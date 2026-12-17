import { useEffect, useState } from "react";

export function Countdown({ to }: { to: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (now === null) return <span className="sticker bg-muted">…</span>;
  const ms = new Date(to).getTime() - now;
  if (ms <= 0) return <span className="sticker bg-destructive text-destructive-foreground">Registration closed</span>;
  const d = Math.floor(ms / 86400000);
  const h = Math.floor((ms % 86400000) / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return (
    <span className="sticker bg-accent tabular-nums">
      ⏱ {d > 0 && `${d}d `}{h}h {m}m {s}s left
    </span>
  );
}
