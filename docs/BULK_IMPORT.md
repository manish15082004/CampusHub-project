# Bulk student import — proposed secure flow (not built yet)

Nothing is imported until the college supplies a **sample spreadsheet** (headers only or a few fake rows — no real students yet).

1. Faculty uploads a CSV/XLSX in the admin panel. A server function (faculty-only, checked against `user_roles`) validates columns: email, full name, roll number, department, year, phone.
2. The server shows a preview with errors and duplicates; nothing is created yet.
3. On confirm, the server (using the service-role key, never in the browser) creates an **invitation** per student: a one-time, expiring token emailed to the student. No passwords are generated or shared.
4. The student opens the link, sets their own password, and lands in the app with the profile pre-filled (roll number, department etc.). They still confirm the details.
5. Every import and invitation is written to the audit log; expired or unused invitations can be revoked.

Needs from the college: the spreadsheet layout, the sender email domain for invitations, and confirmation that students may be emailed.
