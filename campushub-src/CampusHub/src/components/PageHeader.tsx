import type { ReactNode } from "react";

export function PageHeader({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <div className="dot-grid border-b-2 border-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="sticker bg-accent">{kicker}</span>
          <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">{title}</h1>
        </div>
        {children && <div className="flex flex-wrap gap-2">{children}</div>}
      </div>
    </div>
  );
}
