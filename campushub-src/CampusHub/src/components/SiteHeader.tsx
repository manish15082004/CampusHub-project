import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";

const linkCls =
  "rounded-full px-3 py-1.5 text-sm font-semibold hover:bg-muted [&.active]:bg-ink [&.active]:text-paper";

export function SiteHeader() {
  const { user, isFaculty } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const qc = useQueryClient();

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  const links = (
    <>
      <Link to="/events" className={linkCls} onClick={() => setOpen(false)}>Events</Link>
      <Link to="/committees" className={linkCls} onClick={() => setOpen(false)}>Committees</Link>
      <Link to="/volunteer" className={linkCls} onClick={() => setOpen(false)}>Volunteer</Link>
      <Link to="/hall-of-fame" className={linkCls} onClick={() => setOpen(false)}>Hall of Fame</Link>
      {user && <Link to="/hours" className={linkCls} onClick={() => setOpen(false)}>My Dashboard</Link>}
      {user && <Link to="/claims" className={linkCls} onClick={() => setOpen(false)}>Achievements</Link>}
      {isFaculty && <Link to="/faculty" className={linkCls} onClick={() => setOpen(false)}>Admin Panel</Link>}
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-extrabold">
          <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-accent shadow-pop">
            <Zap className="h-5 w-5" />
          </span>
          CampusHub
        </Link>
        <nav className="ml-4 hidden items-center gap-1 lg:flex">{links}</nav>
        <div className="ml-auto hidden lg:block">
          {user ? (
            <Button variant="outline" size="sm" onClick={signOut}>Sign out</Button>
          ) : (
            <Button asChild size="sm"><Link to="/auth">Sign in</Link></Button>
          )}
        </div>
        <button className="ml-auto lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="flex flex-col gap-1 border-t-2 border-ink px-4 py-3 lg:hidden">
          {links}
          {user ? (
            <Button variant="outline" size="sm" onClick={signOut}>Sign out</Button>
          ) : (
            <Button asChild size="sm"><Link to="/auth" onClick={() => setOpen(false)}>Sign in</Link></Button>
          )}
        </div>
      )}
    </header>
  );
}
