-- 0004: backend enforcement fixes, committee-scoped permissions, audit coverage, Hall of Fame photos.
-- Review before applying to an existing project; written to be idempotent where practical.

-- ---------------------------------------------------------------------------
-- Private storage buckets (never public; files are shown through signed URLs)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public) values
  ('flyers', 'flyers', false), ('certificates', 'certificates', false),
  ('proofs', 'proofs', false), ('hall-of-fame', 'hall-of-fame', false)
on conflict (id) do update set public = false;

create policy "Read hall of fame photos" on storage.objects for select to anon, authenticated using (bucket_id = 'hall-of-fame');
create policy "Faculty upload hall photos" on storage.objects for insert to authenticated with check (bucket_id = 'hall-of-fame' and public.has_role(auth.uid(), 'faculty'));
create policy "Faculty delete hall photos" on storage.objects for delete to authenticated using (bucket_id = 'hall-of-fame' and public.has_role(auth.uid(), 'faculty'));

alter table public.hall_of_fame add column photo_path text;

-- ---------------------------------------------------------------------------
-- First signup becomes faculty: serialise concurrent signups
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  perform pg_advisory_xact_lock(727001);
  insert into public.profiles (id, full_name, department)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''), coalesce(new.raw_user_meta_data->>'department', ''));
  if not exists (select 1 from public.user_roles where role = 'faculty') then
    insert into public.user_roles (user_id, role) values (new.id, 'faculty');
  else
    insert into public.user_roles (user_id, role) values (new.id, 'student');
  end if;
  return new;
end $$;

-- Never remove the last faculty account
create or replace function public.keep_one_faculty()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if old.role = 'faculty' and not exists (select 1 from public.user_roles where role = 'faculty' and id <> old.id) then
    raise exception 'At least one faculty account must remain';
  end if;
  return old;
end $$;
create trigger keep_one_faculty before delete on public.user_roles for each row execute function public.keep_one_faculty();

-- ---------------------------------------------------------------------------
-- Students must complete their profile before onboarded = true
-- ---------------------------------------------------------------------------
create or replace function public.guard_profile_onboarding()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.onboarded and auth.uid() = new.id and not public.has_role(auth.uid(), 'faculty') then
    if btrim(new.full_name) = '' or btrim(new.roll_number) = '' or btrim(new.department) = ''
       or btrim(new.year_of_study) = '' or btrim(new.phone) = '' then
      raise exception 'Name, roll number, department, year and phone are required';
    end if;
  end if;
  return new;
end $$;
create trigger guard_profile_onboarding before update on public.profiles for each row execute function public.guard_profile_onboarding();

-- ---------------------------------------------------------------------------
-- Events: faculty, or the head of the event's committee, manage events
-- ---------------------------------------------------------------------------
alter table public.events add column committee_id uuid references public.committees(id) on delete set null;

drop policy "Signed-in users post events" on public.events;
drop policy "Owner or faculty update events" on public.events;
drop policy "Owner or faculty delete events" on public.events;
create policy "Faculty or head post events" on public.events for insert to authenticated
  with check (auth.uid() = created_by and (public.has_role(auth.uid(), 'faculty') or (committee_id is not null and public.is_committee_head(auth.uid(), committee_id))));
create policy "Faculty or head update events" on public.events for update to authenticated
  using (public.has_role(auth.uid(), 'faculty') or (committee_id is not null and public.is_committee_head(auth.uid(), committee_id)))
  with check (public.has_role(auth.uid(), 'faculty') or (committee_id is not null and public.is_committee_head(auth.uid(), committee_id)));
create policy "Faculty or head delete events" on public.events for delete to authenticated
  using (public.has_role(auth.uid(), 'faculty') or (committee_id is not null and public.is_committee_head(auth.uid(), committee_id)));

-- "Event owner" now means head of the committee that runs the event (faculty are covered separately)
create or replace function public.is_event_owner(_user_id uuid, _event_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.events e where e.id = _event_id and e.committee_id is not null and public.is_committee_head(_user_id, e.committee_id))
$$;

-- No registering for events that already happened
create or replace function public.check_event_registration()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select event_date from public.events where id = new.event_id) < current_date then
    raise exception 'This event has already taken place';
  end if;
  return new;
end $$;
create trigger check_event_registration before insert on public.event_registrations for each row execute function public.check_event_registration();

-- ---------------------------------------------------------------------------
-- Volunteer workflow: state machine, slot limit, one credit per application
-- ---------------------------------------------------------------------------
alter table public.activity_hours add column source_application_id uuid references public.volunteer_applications(id) on delete set null;
create unique index activity_hours_one_credit_per_application on public.activity_hours (source_application_id) where source_application_id is not null;

create or replace function public.guard_volunteer_update()
returns trigger language plpgsql security definer set search_path = public as $$
declare taken int; slot_limit int;
begin
  if new.drive_id is distinct from old.drive_id or new.student_id is distinct from old.student_id then
    raise exception 'Application ownership cannot change';
  end if;

  if public.has_role(auth.uid(), 'faculty') then
    if new.status is distinct from old.status and not (
         (old.status = 'applied'      and new.status in ('selected','not_selected'))
      or (old.status = 'not_selected' and new.status = 'selected')
      or (old.status = 'selected'     and new.status = 'not_selected')
      or (old.status = 'submitted'    and new.status in ('completed','rejected'))) then
      raise exception 'Invalid status change: % to %', old.status, new.status;
    end if;
    if old.status = 'completed' and (new.hours_awarded is distinct from old.hours_awarded or new.proof_path is distinct from old.proof_path) then
      raise exception 'Credited hours cannot be changed here';
    end if;
  else
    -- students: only upload/replace proof while selected, submitted or after a rejection
    if auth.uid() is distinct from old.student_id
       or old.status not in ('selected','submitted','rejected') or new.status <> 'submitted'
       or new.proof_path is null or split_part(new.proof_path, '/', 1) <> old.student_id::text
       or new.hours_awarded is distinct from old.hours_awarded
       or new.reviewed_by is distinct from old.reviewed_by
       or new.reviewer_note is distinct from old.reviewer_note then
      raise exception 'You can only upload proof after being selected';
    end if;
  end if;

  -- slot limit (lock the drive row so two selections cannot both take the last slot)
  if new.status = 'selected' and old.status is distinct from 'selected' then
    select slots into slot_limit from public.volunteer_drives where id = new.drive_id for update;
    select count(*) into taken from public.volunteer_applications
      where drive_id = new.drive_id and id <> new.id and status in ('selected','submitted','completed','rejected');
    if taken >= slot_limit then
      raise exception 'All volunteer slots for this drive are filled';
    end if;
  end if;

  if new.status = 'completed' and old.status <> 'completed' then
    if coalesce(new.hours_awarded, 0) <= 0 then
      raise exception 'Hours awarded must be greater than 0';
    end if;
    insert into public.activity_hours (student_id, hours, activity, logged_by, source_application_id)
    values (new.student_id, new.hours_awarded,
      'Volunteer: ' || (select title from public.volunteer_drives where id = new.drive_id),
      auth.uid(), new.id)
    on conflict (source_application_id) where source_application_id is not null do nothing;
  end if;
  return new;
end $$;

-- ---------------------------------------------------------------------------
-- Committees: heads manage only their own committee's public details
-- ---------------------------------------------------------------------------
create or replace function public.guard_committee_update()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if current_setting('app.internal', true) = '1' or public.has_role(auth.uid(), 'faculty') then
    return new;
  end if;
  if new.name is distinct from old.name or new.category is distinct from old.category
     or new.capacity is distinct from old.capacity or new.members_count is distinct from old.members_count then
    raise exception 'Committee heads can edit description, contact and recruiting status only';
  end if;
  return new;
end $$;
create trigger guard_committee_update before update on public.committees for each row execute function public.guard_committee_update();

create or replace function public.check_committee_application()
returns trigger language plpgsql security definer set search_path = public as $$
declare c public.committees;
begin
  select * into c from public.committees where id = new.committee_id;
  if not c.recruiting or c.members_count >= c.capacity then
    raise exception 'This committee is not accepting applications';
  end if;
  return new;
end $$;
create trigger check_committee_application before insert on public.committee_applications for each row execute function public.check_committee_application();

create or replace function public.guard_committee_application()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.committee_id is distinct from old.committee_id or new.student_id is distinct from old.student_id
     or new.message is distinct from old.message or new.created_at is distinct from old.created_at then
    raise exception 'Only the decision can be changed';
  end if;
  if new.status is distinct from old.status and old.status <> 'pending' then
    raise exception 'This application has already been decided';
  end if;
  return new;
end $$;
create trigger guard_committee_application before update on public.committee_applications for each row execute function public.guard_committee_application();

create or replace function public.on_committee_app_update()
returns trigger language plpgsql security definer set search_path = public as $$
declare n text; c public.committees;
begin
  if new.status is distinct from old.status then
    select * into c from public.committees where id = new.committee_id for update;
    n := c.name;
    if new.status = 'accepted' then
      if c.members_count >= c.capacity then raise exception 'Committee is full'; end if;
      perform set_config('app.internal', '1', true);
      update public.committees set members_count = members_count + 1, updated_at = now() where id = new.committee_id;
      perform set_config('app.internal', '0', true);
      perform public.notify(new.student_id, 'Welcome to ' || n || '!', 'Your application was accepted', '/committees');
    elsif new.status = 'rejected' then
      perform public.notify(new.student_id, 'Committee application update', n || ' could not take you this time', '/committees');
    end if;
    perform public.audit('committee.' || new.status, n || ' — ' || public.student_name(new.student_id));
  end if;
  return new;
end $$;

-- Head list is only for signed-in users
drop policy "Anyone sees heads" on public.committee_heads;
create policy "Signed-in see heads" on public.committee_heads for select to authenticated using (true);
revoke select on public.committee_heads from anon;

-- ---------------------------------------------------------------------------
-- Change history: audit every faculty/head-managed table
-- ---------------------------------------------------------------------------
create or replace function public.audit_changes()
returns trigger language plpgsql security definer set search_path = public as $$
declare r jsonb; label text;
begin
  r := to_jsonb(coalesce(new, old));
  label := coalesce(r->>'title', r->>'name', r->>'activity', r->>'id');
  if tg_table_name = 'committee_heads' then
    label := (select name from public.committees where id = (r->>'committee_id')::uuid) || ' — ' || public.student_name((r->>'user_id')::uuid);
  end if;
  perform public.audit(lower(tg_table_name || '.' || tg_op), label);
  return coalesce(new, old);
end $$;
create trigger audit_events after insert or update or delete on public.events for each row execute function public.audit_changes();
create trigger audit_drives after insert or update or delete on public.volunteer_drives for each row execute function public.audit_changes();
create trigger audit_committees after insert or update or delete on public.committees for each row execute function public.audit_changes();
create trigger audit_hall after insert or update or delete on public.hall_of_fame for each row execute function public.audit_changes();
create trigger audit_heads after insert or delete on public.committee_heads for each row execute function public.audit_changes();
create trigger audit_hours_edit after update or delete on public.activity_hours for each row execute function public.audit_changes();

create or replace function public.on_head_assigned()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  perform public.notify(new.user_id, 'You are now a committee head', (select name from public.committees where id = new.committee_id), '/committees');
  return new;
end $$;
create trigger on_head_assigned after insert on public.committee_heads for each row execute function public.on_head_assigned();

-- Heads can read profiles of people registered for their committee's events (covered by is_event_owner above)

-- ---------------------------------------------------------------------------
-- Demonstration content must not look like real college details
-- ---------------------------------------------------------------------------
update public.committees set contact = '' where contact like '%@campus.edu';
update public.hall_of_fame set detail = btrim(detail || ' (demonstration content)') where detail not like '%demonstration content%';
