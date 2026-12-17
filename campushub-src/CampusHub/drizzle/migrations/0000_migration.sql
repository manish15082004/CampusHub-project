
create type public.app_role as enum ('faculty', 'student');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  department text not null default '',
  target_hours int not null default 60,
  created_at timestamptz not null default now()
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create policy "Signed-in users view profiles" on public.profiles for select to authenticated using (true);
create policy "Users update own profile" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
create policy "Faculty update profiles" on public.profiles for update to authenticated using (public.has_role(auth.uid(), 'faculty'));

create policy "Users view own roles" on public.user_roles for select to authenticated using (auth.uid() = user_id or public.has_role(auth.uid(), 'faculty'));
create policy "Faculty manage roles" on public.user_roles for insert to authenticated with check (public.has_role(auth.uid(), 'faculty'));
create policy "Faculty delete roles" on public.user_roles for delete to authenticated using (public.has_role(auth.uid(), 'faculty'));

-- Only faculty may change target_hours
create or replace function public.guard_profile_target()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.target_hours is distinct from old.target_hours and not public.has_role(auth.uid(), 'faculty') then
    raise exception 'Only faculty can change required hours';
  end if;
  return new;
end $$;
create trigger guard_profile_target before update on public.profiles for each row execute function public.guard_profile_target();

-- New user: profile + role (first user becomes faculty)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, department)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''), coalesce(new.raw_user_meta_data->>'department', ''));
  if not exists (select 1 from public.user_roles where role = 'faculty') then
    insert into public.user_roles (user_id, role) values (new.id, 'faculty');
  else
    insert into public.user_roles (user_id, role) values (new.id, 'student');
  end if;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Committees
create table public.committees (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'Club',
  description text not null default '',
  capacity int not null default 20,
  members_count int not null default 0,
  recruiting boolean not null default true,
  contact text not null default '',
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
grant select on public.committees to anon;
grant select, insert, update, delete on public.committees to authenticated;
grant all on public.committees to service_role;
alter table public.committees enable row level security;
create policy "Anyone views committees" on public.committees for select to anon, authenticated using (true);
create policy "Faculty insert committees" on public.committees for insert to authenticated with check (public.has_role(auth.uid(), 'faculty'));
create policy "Faculty update committees" on public.committees for update to authenticated using (public.has_role(auth.uid(), 'faculty'));
create policy "Faculty delete committees" on public.committees for delete to authenticated using (public.has_role(auth.uid(), 'faculty'));

-- Events
create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  event_date date not null,
  start_time text not null default '',
  venue text not null default '',
  organizer text not null default '',
  flyer_url text,
  created_by uuid,
  created_at timestamptz not null default now()
);
grant select on public.events to anon;
grant select, insert, update, delete on public.events to authenticated;
grant all on public.events to service_role;
alter table public.events enable row level security;
create policy "Anyone views events" on public.events for select to anon, authenticated using (true);
create policy "Signed-in users post events" on public.events for insert to authenticated with check (auth.uid() = created_by);
create policy "Owner or faculty update events" on public.events for update to authenticated using (auth.uid() = created_by or public.has_role(auth.uid(), 'faculty'));
create policy "Owner or faculty delete events" on public.events for delete to authenticated using (auth.uid() = created_by or public.has_role(auth.uid(), 'faculty'));

-- Activity hours
create table public.activity_hours (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null,
  hours numeric(6,2) not null check (hours > 0),
  activity text not null,
  logged_by uuid not null,
  created_at timestamptz not null default now()
);
grant select, insert, update, delete on public.activity_hours to authenticated;
grant all on public.activity_hours to service_role;
alter table public.activity_hours enable row level security;
create policy "Students view own hours" on public.activity_hours for select to authenticated using (auth.uid() = student_id or public.has_role(auth.uid(), 'faculty'));
create policy "Faculty log hours" on public.activity_hours for insert to authenticated with check (public.has_role(auth.uid(), 'faculty') and logged_by = auth.uid());
create policy "Faculty edit hours" on public.activity_hours for update to authenticated using (public.has_role(auth.uid(), 'faculty'));
create policy "Faculty delete hours" on public.activity_hours for delete to authenticated using (public.has_role(auth.uid(), 'faculty'));

-- Achievement claims
create table public.achievement_claims (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null,
  title text not null,
  category text not null default 'Hackathon',
  event_date date,
  certificate_path text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  points int not null default 0,
  reviewer_note text not null default '',
  reviewed_by uuid,
  created_at timestamptz not null default now()
);
grant select, insert, update on public.achievement_claims to authenticated;
grant all on public.achievement_claims to service_role;
alter table public.achievement_claims enable row level security;
create policy "View own or faculty" on public.achievement_claims for select to authenticated using (auth.uid() = student_id or public.has_role(auth.uid(), 'faculty'));
create policy "Students submit own pending" on public.achievement_claims for insert to authenticated with check (auth.uid() = student_id and status = 'pending' and points = 0 and reviewed_by is null);
create policy "Faculty review" on public.achievement_claims for update to authenticated using (public.has_role(auth.uid(), 'faculty'));

-- Hall of fame
create table public.hall_of_fame (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  achievement text not null,
  category text not null default 'Academic',
  detail text not null default '',
  year int not null default extract(year from now())::int,
  created_at timestamptz not null default now()
);
grant select on public.hall_of_fame to anon;
grant select, insert, update, delete on public.hall_of_fame to authenticated;
grant all on public.hall_of_fame to service_role;
alter table public.hall_of_fame enable row level security;
create policy "Anyone views hall of fame" on public.hall_of_fame for select to anon, authenticated using (true);
create policy "Faculty add fame" on public.hall_of_fame for insert to authenticated with check (public.has_role(auth.uid(), 'faculty'));
create policy "Faculty edit fame" on public.hall_of_fame for update to authenticated using (public.has_role(auth.uid(), 'faculty'));
create policy "Faculty delete fame" on public.hall_of_fame for delete to authenticated using (public.has_role(auth.uid(), 'faculty'));

-- Storage policies
create policy "Public read flyers" on storage.objects for select using (bucket_id = 'flyers');
create policy "Auth upload flyers" on storage.objects for insert to authenticated with check (bucket_id = 'flyers' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Upload own certificates" on storage.objects for insert to authenticated with check (bucket_id = 'certificates' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Read own or faculty certificates" on storage.objects for select to authenticated using (bucket_id = 'certificates' and ((storage.foldername(name))[1] = auth.uid()::text or public.has_role(auth.uid(), 'faculty')));

-- Seed
insert into public.committees (name, category, description, capacity, members_count, recruiting, contact) values
('Code Guild', 'Technical', 'Coding club running weekly build nights and the annual campus hackathon.', 40, 31, true, 'codeguild@campus.edu'),
('Rhythm Collective', 'Cultural', 'Dance, music and theatre crew behind the spring cultural fest.', 30, 30, false, 'rhythm@campus.edu'),
('Green Campus Cell', 'Social', 'Sustainability drives, tree plantations and e-waste collection.', 25, 12, true, 'green@campus.edu'),
('Entrepreneurship Cell', 'Technical', 'Startup talks, pitch competitions and founder mentorship.', 35, 28, true, 'ecell@campus.edu'),
('Sports Council', 'Sports', 'Organises inter-college tournaments and intramural leagues.', 50, 44, true, 'sports@campus.edu'),
('Literary Society', 'Cultural', 'Debates, MUNs, poetry slams and the campus magazine.', 20, 17, false, 'lit@campus.edu');

insert into public.events (title, description, event_date, start_time, venue, organizer) values
('HackNight 2026', '24-hour hackathon with prizes worth 1 lakh.', current_date + 5, '10:00 AM', 'Main Auditorium', 'Code Guild'),
('Spring Cultural Fest', 'Three days of dance, music and food stalls.', current_date + 12, '5:00 PM', 'Open Air Theatre', 'Rhythm Collective'),
('Plantation Drive', 'Plant 500 saplings around the north campus.', current_date + 3, '7:30 AM', 'North Gate', 'Green Campus Cell'),
('Founders Fireside', 'Chat with three alumni startup founders.', current_date + 8, '4:00 PM', 'Seminar Hall B', 'Entrepreneurship Cell');

insert into public.hall_of_fame (name, achievement, category, detail, year) values
('Ananya Rao', 'University Rank 1 — Computer Science', 'Academic', 'CGPA 9.84', 2026),
('Rohan Mehta', 'Winner, Smart India Hackathon', 'Hackathon', 'Team lead, AgriSense', 2026),
('Women''s Basketball Team', 'State Inter-University Champions', 'Sports', 'Unbeaten season', 2026),
('Ishaan Verma', 'University Rank 2 — Mechanical', 'Academic', 'CGPA 9.71', 2026),
('Sana Qureshi', 'Gold, National Classical Dance', 'Cultural', 'Bharatanatyam solo', 2025);
