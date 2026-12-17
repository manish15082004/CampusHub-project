import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Menu, UserRound, X } from "lucide-react";
import logo from "@/assets/gnims-logo.png";
import { Button } from "@/components/ui/button";
import { NotificationBell } from "@/components/NotificationBell";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";

const linkCls =
  "whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm font-semibold hover:bg-muted [&.active]:bg-ink [&.active]:text-paper";

export function SiteHeader() {
  const { user, isFaculty } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const qc = useQueryClient();

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    setOpen(false);
    navigate({ to: "/auth", replace: true });
  }

  const close = () => setOpen(false);
  const links = (
    <>
      <Link to="/events" className={linkCls} onClick={close}>Events</Link>
      <Link to="/committees" className={linkCls} onClick={close}>Committees</Link>
      <Link to="/volunteer" className={linkCls} onClick={close}>Volunteer</Link>
      <Link to="/hall-of-fame" className={linkCls} onClick={close}>Hall of Fame</Link>
      {user && <Link to="/hours" className={linkCls} onClick={close}>My Dashboard</Link>}
      {user && <Link to="/claims" className={linkCls} onClick={close}>Certificates</Link>}
      {user && <Link to="/leaderboard" className={linkCls} onClick={close}>Leaderboard</Link>}
      {isFaculty && <Link to="/faculty" className={linkCls} onClick={close}>Admin Panel</Link>}
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-extrabold">
          <img src={logo} alt="GNIMS logo" width={44} height={38} className="h-10 w-auto" />
          <span className="leading-none">
            CampusHub
            <span className="hidden text-[10px] font-semibold uppercase tracking-wide text-muted-foreground sm:block">Guru Nanak Institute of Management Studies</span>
          </span>
        </Link>
        <nav className="ml-4 hidden items-center gap-1 xl:flex">{links}</nav>
        <div className="ml-auto flex items-center gap-2">
          {user && <NotificationBell userId={user.id} />}
          {user && (
            <Link to="/profile" aria-label="My profile" className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-card hover:bg-muted">
              <UserRound className="h-5 w-5" />
            </Link>
          )}
          <div className="hidden xl:block">
            {user ? (
              <Button variant="outline" size="sm" onClick={signOut}>Sign out</Button>
            ) : (
              <Button asChild size="sm"><Link to="/auth">Sign in</Link></Button>
            )}
          </div>
          <button className="xl:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div className="flex flex-col gap-1 border-t-2 border-ink px-4 py-3 xl:hidden">
          {links}
          {user ? (
            <Button variant="outline" size="sm" onClick={signOut}>Sign out</Button>
          ) : (
            <Button asChild size="sm"><Link to="/auth" onClick={close}>Sign in</Link></Button>
          )}
        </div>
      )}
    </header>
  );
}
