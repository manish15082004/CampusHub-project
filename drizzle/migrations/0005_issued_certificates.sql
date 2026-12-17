-- 0005: certificates issued by faculty (students can view and download, never edit or delete)
create table public.issued_certificates (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null,
  title text not null,
  note text not null default '',
  file_path text not null,
  issued_by uuid not null,
  created_at timestamptz not null default now()
);
grant select, insert, delete on public.issued_certificates to authenticated;
grant all on public.issued_certificates to service_role;
alter table public.issued_certificates enable row level security;
create policy "View own or faculty issued certificates" on public.issued_certificates for select to authenticated
  using (auth.uid() = student_id or public.has_role(auth.uid(), 'faculty'));
create policy "Faculty issue certificates" on public.issued_certificates for insert to authenticated
  with check (public.has_role(auth.uid(), 'faculty') and issued_by = auth.uid());
create policy "Faculty revoke certificates" on public.issued_certificates for delete to authenticated
  using (public.has_role(auth.uid(), 'faculty'));
-- deliberately no UPDATE policy: nobody can alter an issued certificate

-- Faculty may upload files into any student's folder of the private certificates bucket
create policy "Faculty upload issued certificate files" on storage.objects for insert to authenticated
  with check (bucket_id = 'certificates' and public.has_role(auth.uid(), 'faculty'));

-- Students can withdraw their own claim while it is still pending
grant delete on public.achievement_claims to authenticated;
create policy "Students withdraw pending claims" on public.achievement_claims for delete to authenticated
  using (auth.uid() = student_id and status = 'pending');

create or replace function public.on_certificate_issued()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  perform public.notify(new.student_id, 'A certificate was issued to you', new.title, '/claims');
  perform public.audit('certificate.issued', new.title || ' to ' || public.student_name(new.student_id));
  return new;
end $$;
create trigger on_certificate_issued after insert on public.issued_certificates for each row execute function public.on_certificate_issued();

create or replace function public.on_certificate_revoked()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  perform public.audit('certificate.revoked', old.title || ' from ' || public.student_name(old.student_id));
  return old;
end $$;
create trigger on_certificate_revoked after delete on public.issued_certificates for each row execute function public.on_certificate_revoked();
