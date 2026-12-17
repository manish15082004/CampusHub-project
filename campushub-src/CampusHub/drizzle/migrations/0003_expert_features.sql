
-- Committee heads
create table public.committee_heads (
  id uuid primary key default gen_random_uuid(),
  committee_id uuid not null references public.committees(id) on delete cascade,
  user_id uuid not null,
  unique (committee_id, user_id)
);
grant select, insert, delete on public.committee_heads to authenticated;
grant select on public.committee_heads to anon;
grant all on public.committee_heads to service_role;
alter table public.committee_heads enable row level security;

create or replace function public.is_committee_head(_user_id uuid, _committee_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.committee_heads where user_id = _user_id and committee_id = _committee_id)
$$;

create policy "Anyone sees heads" on public.committee_heads for select to anon, authenticated using (true);
create policy "Faculty assign heads" on public.committee_heads for insert to authenticated with check (public.has_role(auth.uid(), 'faculty'));
create policy "Faculty remove heads" on public.committee_heads for delete to authenticated using (public.has_role(auth.uid(), 'faculty'));
create policy "Heads update own committee" on public.committees for update to authenticated using (public.is_committee_head(auth.uid(), id));

-- Committee applications
create table public.committee_applications (
  id uuid primary key default gen_random_uuid(),
  committee_id uuid not null references public.committees(id) on delete cascade,
  student_id uuid not null,
  message text not null default '',
  status text not null default 'pending' check (status in ('pending','accepted','rejected')),
  created_at timestamptz not null default now(),
  unique (committee_id, student_id)
);
grant select, insert, update, delete on public.committee_applications to authenticated;
grant all on public.committee_applications to service_role;
alter table public.committee_applications enable row level security;
create policy "View own, head or faculty" on public.committee_applications for select to authenticated using (auth.uid() = student_id or public.has_role(auth.uid(), 'faculty') or public.is_committee_head(auth.uid(), committee_id));
create policy "Students apply to committee" on public.committee_applications for insert to authenticated with check (auth.uid() = student_id and status = 'pending');
create policy "Head or faculty decide" on public.committee_applications for update to authenticated using (public.has_role(auth.uid(), 'faculty') or public.is_committee_head(auth.uid(), committee_id));
create policy "Students withdraw pending" on public.committee_applications for delete to authenticated using (auth.uid() = student_id and status = 'pending');

-- Event registrations
create table public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  student_id uuid not null,
  attended boolean not null default false,
  created_at timestamptz not null default now(),
  unique (event_id, student_id)
);
grant select, insert, update, delete on public.event_registrations to authenticated;
grant all on public.event_registrations to service_role;
alter table public.event_registrations enable row level security;
create or replace function public.is_event_owner(_user_id uuid, _event_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.events where id = _event_id and created_by = _user_id)
$$;
create policy "View own or organizer regs" on public.event_registrations for select to authenticated using (auth.uid() = student_id or public.has_role(auth.uid(), 'faculty') or public.is_event_owner(auth.uid(), event_id));
create policy "Students register" on public.event_registrations for insert to authenticated with check (auth.uid() = student_id and attended = false);
create policy "Students unregister" on public.event_registrations for delete to authenticated using (auth.uid() = student_id and attended = false);
create policy "Organizer marks attendance" on public.event_registrations for update to authenticated using (public.has_role(auth.uid(), 'faculty') or public.is_event_owner(auth.uid(), event_id));

create or replace function public.event_counts()
returns table (event_id uuid, registered int, attended int)
language sql stable security definer set search_path = public as $$
  select event_id, count(*)::int, count(*) filter (where attended)::int from public.event_registrations group by event_id
$$;
grant execute on function public.event_counts() to anon, authenticated;

-- Notifications
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  title text not null,
  body text not null default '',
  link text not null default '',
  read boolean not null default false,
  created_at timestamptz not null default now()
);
grant select, update, delete on public.notifications to authenticated;
grant all on public.notifications to service_role;
alter table public.notifications enable row level security;
create policy "Own notifications" on public.notifications for select to authenticated using (auth.uid() = user_id);
create policy "Mark own read" on public.notifications for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Delete own" on public.notifications for delete to authenticated using (auth.uid() = user_id);
alter publication supabase_realtime add table public.notifications;

create or replace function public.notify(_user uuid, _title text, _body text, _link text)
returns void language sql security definer set search_path = public as $$
  insert into public.notifications (user_id, title, body, link) values (_user, _title, _body, _link)
$$;
revoke execute on function public.notify(uuid, text, text, text) from public, anon, authenticated;

-- Audit log
create table public.audit_log (
  id uuid primary key default gen_random_uuid(),
  actor uuid,
  action text not null,
  details text not null default '',
  created_at timestamptz not null default now()
);
grant select on public.audit_log to authenticated;
grant all on public.audit_log to service_role;
alter table public.audit_log enable row level security;
create policy "Faculty read audit" on public.audit_log for select to authenticated using (public.has_role(auth.uid(), 'faculty'));

create or replace function public.audit(_action text, _details text)
returns void language sql security definer set search_path = public as $$
  insert into public.audit_log (actor, action, details) values (auth.uid(), _action, _details)
$$;
revoke execute on function public.audit(text, text) from public, anon, authenticated;

create or replace function public.student_name(_id uuid)
returns text language sql stable security definer set search_path = public as $$
  select coalesce(nullif(full_name, ''), 'a student') from public.profiles where id = _id
$$;

-- Triggers: hours
create or replace function public.on_hours_insert()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  perform public.notify(new.student_id, '+' || new.hours || ' activity hours credited', new.activity, '/hours');
  perform public.audit('hours.logged', new.hours || 'h to ' || public.student_name(new.student_id) || ' — ' || new.activity);
  return new;
end $$;
create trigger on_hours_insert after insert on public.activity_hours for each row execute function public.on_hours_insert();

-- Claims
create or replace function public.on_claim_update()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.status is distinct from old.status and new.status in ('approved','rejected') then
    perform public.notify(new.student_id, 'Achievement ' || new.status, new.title || case when new.status = 'approved' then ' (+' || new.points || ' pts)' else '' end, '/claims');
    perform public.audit('claim.' || new.status, new.title || ' — ' || public.student_name(new.student_id) || ' (' || new.points || ' pts)');
  end if;
  return new;
end $$;
create trigger on_claim_update after update on public.achievement_claims for each row execute function public.on_claim_update();

-- Volunteer
create or replace function public.on_volunteer_update()
returns trigger language plpgsql security definer set search_path = public as $$
declare t text;
begin
  if new.status is distinct from old.status then
    select title into t from public.volunteer_drives where id = new.drive_id;
    if new.status = 'selected' then perform public.notify(new.student_id, 'You''re selected as a volunteer!', t || ' — upload a photo after the event', '/hours');
    elsif new.status = 'not_selected' then perform public.notify(new.student_id, 'Volunteer update', 'Not selected for ' || t || ' this time', '/volunteer');
    elsif new.status = 'rejected' then perform public.notify(new.student_id, 'Volunteer proof rejected', t || coalesce(': ' || nullif(new.reviewer_note, ''), ''), '/hours');
    end if;
    if new.status in ('selected','completed','rejected') then
      perform public.audit('volunteer.' || new.status, t || ' — ' || public.student_name(new.student_id));
    end if;
  end if;
  return new;
end $$;
create trigger on_volunteer_update after update on public.volunteer_applications for each row execute function public.on_volunteer_update();

-- Committee applications
create or replace function public.on_committee_app_update()
returns trigger language plpgsql security definer set search_path = public as $$
declare n text;
begin
  if new.status is distinct from old.status then
    select name into n from public.committees where id = new.committee_id;
    if new.status = 'accepted' then
      update public.committees set members_count = members_count + 1, updated_at = now() where id = new.committee_id;
      perform public.notify(new.student_id, 'Welcome to ' || n || '!', 'Your application was accepted', '/committees');
    elsif new.status = 'rejected' then
      perform public.notify(new.student_id, 'Committee application update', n || ' could not take you this time', '/committees');
    end if;
    perform public.audit('committee.' || new.status, n || ' — ' || public.student_name(new.student_id));
  end if;
  return new;
end $$;
create trigger on_committee_app_update after update on public.committee_applications for each row execute function public.on_committee_app_update();

-- Roles audit
create or replace function public.on_role_change()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' and auth.uid() is not null then perform public.audit('role.granted', new.role || ' to ' || public.student_name(new.user_id));
  elsif tg_op = 'DELETE' then perform public.audit('role.removed', old.role || ' from ' || public.student_name(old.user_id)); end if;
  return coalesce(new, old);
end $$;
create trigger on_role_change after insert or delete on public.user_roles for each row execute function public.on_role_change();

-- Leaderboard
create or replace function public.leaderboard()
returns table (student_id uuid, full_name text, department text, hours numeric, points int)
language sql stable security definer set search_path = public as $$
  select p.id, p.full_name, p.department,
    coalesce((select sum(h.hours) from public.activity_hours h where h.student_id = p.id), 0),
    coalesce((select sum(c.points) from public.achievement_claims c where c.student_id = p.id and c.status = 'approved'), 0)::int
  from public.profiles p
  where p.onboarded and not public.has_role(p.id, 'faculty')
  order by 5 desc, 4 desc limit 50
$$;
revoke execute on function public.leaderboard() from public, anon;
grant execute on function public.leaderboard() to authenticated;

-- Heads can see applicant names
create policy "Heads view applicant profiles" on public.profiles for select to authenticated using (
  exists (select 1 from public.committee_applications a where a.student_id = profiles.id and public.is_committee_head(auth.uid(), a.committee_id))
);
-- Event owners see registrants
create policy "Organizers view registrant profiles" on public.profiles for select to authenticated using (
  exists (select 1 from public.event_registrations r where r.student_id = profiles.id and public.is_event_owner(auth.uid(), r.event_id))
);
