
alter table public.profiles add column roll_number text not null default '';
alter table public.profiles add column year_of_study text not null default '';
alter table public.profiles add column phone text not null default '';
alter table public.profiles add column onboarded boolean not null default false;

create table public.volunteer_drives (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references public.events(id) on delete set null,
  title text not null,
  description text not null default '',
  slots int not null default 5 check (slots > 0),
  deadline timestamptz not null,
  default_hours numeric(6,2) not null default 2,
  created_by uuid not null,
  created_at timestamptz not null default now()
);
grant select on public.volunteer_drives to anon;
grant select, insert, update, delete on public.volunteer_drives to authenticated;
grant all on public.volunteer_drives to service_role;
alter table public.volunteer_drives enable row level security;
create policy "Anyone views drives" on public.volunteer_drives for select to anon, authenticated using (true);
create policy "Faculty create drives" on public.volunteer_drives for insert to authenticated with check (public.has_role(auth.uid(), 'faculty') and created_by = auth.uid());
create policy "Faculty update drives" on public.volunteer_drives for update to authenticated using (public.has_role(auth.uid(), 'faculty'));
create policy "Faculty delete drives" on public.volunteer_drives for delete to authenticated using (public.has_role(auth.uid(), 'faculty'));

create table public.volunteer_applications (
  id uuid primary key default gen_random_uuid(),
  drive_id uuid not null references public.volunteer_drives(id) on delete cascade,
  student_id uuid not null,
  status text not null default 'applied' check (status in ('applied','selected','not_selected','submitted','completed','rejected')),
  proof_path text,
  student_note text not null default '',
  hours_awarded numeric(6,2),
  reviewer_note text not null default '',
  reviewed_by uuid,
  created_at timestamptz not null default now(),
  unique (drive_id, student_id)
);
grant select, insert, update, delete on public.volunteer_applications to authenticated;
grant all on public.volunteer_applications to service_role;
alter table public.volunteer_applications enable row level security;
create policy "View own or faculty apps" on public.volunteer_applications for select to authenticated using (auth.uid() = student_id or public.has_role(auth.uid(), 'faculty'));
create policy "Students apply" on public.volunteer_applications for insert to authenticated with check (auth.uid() = student_id and status = 'applied' and proof_path is null and hours_awarded is null);
create policy "Students update own" on public.volunteer_applications for update to authenticated using (auth.uid() = student_id) with check (auth.uid() = student_id);
create policy "Faculty update apps" on public.volunteer_applications for update to authenticated using (public.has_role(auth.uid(), 'faculty'));
create policy "Students withdraw applied" on public.volunteer_applications for delete to authenticated using (auth.uid() = student_id and status = 'applied');

-- Registration only before deadline
create or replace function public.check_drive_deadline()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select deadline from public.volunteer_drives where id = new.drive_id) < now() then
    raise exception 'Registration for this drive has closed';
  end if;
  return new;
end $$;
create trigger check_drive_deadline before insert on public.volunteer_applications for each row execute function public.check_drive_deadline();

-- Guard student changes; award hours on completion
create or replace function public.guard_volunteer_update()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not public.has_role(auth.uid(), 'faculty') then
    if old.status not in ('selected','submitted') or new.status not in ('selected','submitted')
       or new.hours_awarded is distinct from old.hours_awarded
       or new.reviewed_by is distinct from old.reviewed_by
       or new.reviewer_note is distinct from old.reviewer_note
       or new.drive_id is distinct from old.drive_id
       or new.student_id is distinct from old.student_id then
      raise exception 'You can only upload proof after being selected';
    end if;
  end if;
  if new.status = 'completed' and old.status <> 'completed' then
    if coalesce(new.hours_awarded, 0) <= 0 then
      raise exception 'Hours awarded must be greater than 0';
    end if;
    insert into public.activity_hours (student_id, hours, activity, logged_by)
    values (new.student_id, new.hours_awarded,
      'Volunteer: ' || (select title from public.volunteer_drives where id = new.drive_id),
      auth.uid());
  end if;
  return new;
end $$;
create trigger guard_volunteer_update before update on public.volunteer_applications for each row execute function public.guard_volunteer_update();

-- Proof images
create policy "Upload own proofs" on storage.objects for insert to authenticated with check (bucket_id = 'proofs' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Read own or faculty proofs" on storage.objects for select to authenticated using (bucket_id = 'proofs' and ((storage.foldername(name))[1] = auth.uid()::text or public.has_role(auth.uid(), 'faculty')));

-- Tighten: signed-in users only see own profile; faculty see all
drop policy "Signed-in users view profiles" on public.profiles;
create policy "Users view own profile" on public.profiles for select to authenticated using (auth.uid() = id or public.has_role(auth.uid(), 'faculty'));

-- Faculty count on drives (public safe): number registered
create or replace function public.drive_counts()
returns table (drive_id uuid, applied int, selected int)
language sql stable security definer set search_path = public as $$
  select drive_id, count(*)::int, count(*) filter (where status in ('selected','submitted','completed'))::int
  from public.volunteer_applications group by drive_id
$$;
grant execute on function public.drive_counts() to anon, authenticated;

alter publication supabase_realtime add table public.volunteer_applications;
