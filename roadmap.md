# Roadmap
Status key: [x] code written and type-checked/built · [ ] not done. **Nothing below has been tested against a live backend or with real logins** — see "Verification still needed".

- [x] Database: committee heads, committee applications, event registrations, notifications, audit log, leaderboard
- [x] Backend hardening (migration 0004): slot limit, status state machine, one credit per application, committee-scoped head powers, faculty-only events, onboarding check, last-faculty guard
- [x] Notification bell, profile and leaderboard wired into the header
- [x] Forgot/reset password (with expired-link state); profile edit; password change re-checks the current password
- [x] Event registration + attendance + calendar view + "Add to calendar" (.ics with 1-hour reminder)
- [x] Committee apply + head/faculty review (capacity enforced)
- [x] Leaderboard + badges
- [x] Admin: Reports (department filter + CSV), Committee heads assignment, History (audit log)
- [x] Privacy & terms pages + footer
- [x] Hall of Fame photos (private bucket, signed URLs)
- [x] Installable app manifest (no offline service worker)
- [ ] Apply migration 0004 to the backend and regenerate `src/integrations/supabase/types.ts` (edited by hand for now)
- [ ] Authenticated end-to-end test of every flow, mobile layout pass, security scan
- [ ] Publish (only when the owner asks)
- Blocked: bulk student import — see docs/BULK_IMPORT.md; real content/branding (needs the college)

## Verification still needed
register → select → upload photo → review → credit hours → dashboard; slot full; deadline closed; double-credit attempt; head cannot touch other committees; password recovery email; flyer scan; phone layouts.

## Demo mode

- `bun run dev:demo` runs the whole app in the browser on sample data (no backend). Use the yellow bar to log in as Faculty, Student or Committee head; `Reset demo` restores the starting data.
- `bun run build:demo` makes a static-style build for showing the college. Demo data lives in the visitor's browser only; the AI flyer scan is simulated.
- Sample logins (demo only): faculty@demo.test / student@demo.test / head@demo.test, password demo1234.
