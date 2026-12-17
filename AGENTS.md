<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## CampusHub architecture
- Data access is client-side via the Supabase browser client with RLS as the security boundary; faculty powers come from `public.user_roles` + `has_role()`, never from UI checks alone.
- The first account to sign up becomes faculty (signup trigger); later accounts are students. Why: bootstraps an admin without seeding credentials.
- Storage buckets are private (workspace blocks public buckets); always display files via signed URLs.
- AI flyer scanning runs in `src/lib/flyer.functions.ts` (auth-required server fn) calling a server-only helper; never call the AI gateway from the browser.
