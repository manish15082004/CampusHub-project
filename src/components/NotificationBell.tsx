import { Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export function NotificationBell({ userId }: { userId: string }) {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { data = [] } = useQuery({
    queryKey: ["notifications", userId],
    queryFn: async () => (await supabase.from("notifications").select("*").eq("user_id", userId).order("created_at", { ascending: false }).limit(20)).data ?? [],
  });
  const unread = data.filter((n) => !n.read).length;

  useEffect(() => {
    const ch = supabase.channel(`notif-${userId}`).on("postgres_changes", { event: "INSERT", schema: "public", table: "notifications", filter: `user_id=eq.${userId}` }, () => {
      qc.invalidateQueries({ queryKey: ["notifications", userId] });
      qc.invalidateQueries({ queryKey: ["my-hours"] });
      qc.invalidateQueries({ queryKey: ["my-claims"] });
      qc.invalidateQueries({ queryKey: ["my-volunteering"] });
    }).subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [userId, qc]);

  useEffect(() => {
    const close = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  async function toggle() {
    setOpen(!open);
    if (!open && unread) {
      await supabase.from("notifications").update({ read: true }).eq("user_id", userId).eq("read", false);
      qc.invalidateQueries({ queryKey: ["notifications", userId] });
    }
  }

  return (
    <div className="relative" ref={ref}>
      <button onClick={toggle} aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-card">
        <Bell className="h-5 w-5" />
        {unread > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full border-2 border-ink bg-primary px-1 text-[10px] font-bold text-primary-foreground">{unread}</span>}
      </button>
      {open && (
        <div className="pop-card absolute right-0 top-12 z-50 max-h-96 w-80 overflow-y-auto p-2">
          <div className="px-2 py-1 font-display font-extrabold">Notifications</div>
          {data.length === 0 && <p className="p-3 text-sm text-muted-foreground">Nothing yet.</p>}
          {data.map((n) => (
            <Link key={n.id} to={n.link || "/hours"} onClick={() => setOpen(false)} className={`block rounded-lg p-2 hover:bg-muted ${n.read ? "" : "bg-accent/40"}`}>
              <div className="text-sm font-bold">{n.title}</div>
              {n.body && <div className="text-xs text-muted-foreground">{n.body}</div>}
              <div className="mt-0.5 text-[10px] text-muted-foreground">{new Date(n.created_at).toLocaleString()}</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
