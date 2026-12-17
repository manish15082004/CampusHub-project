// @vitest-environment jsdom
import { Profiler } from "react";
import { render, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";

vi.stubEnv("VITE_DEMO_MODE", "true");

describe("VolunteerAdmin (demo data)", () => {
  it("settles instead of re-rendering forever", async () => {
    const { supabase } = await import("@/integrations/supabase/client");
    await supabase.auth.signInWithPassword({ email: "faculty@demo.test", password: "demo1234" });
    const { VolunteerAdmin } = await import("@/components/admin/VolunteerAdmin");
    let renders = 0;
    const qc = new QueryClient();
    const view = render(
      <QueryClientProvider client={qc}>
        <Profiler id="va" onRender={() => { renders++; }}><VolunteerAdmin /></Profiler>
      </QueryClientProvider>,
    );
    await waitFor(() => expect(view.container.textContent).toContain("Open a volunteer drive"), { timeout: 3000 });
    await new Promise((r) => setTimeout(r, 1500));
    const settled = renders;
    await new Promise((r) => setTimeout(r, 1000));
    expect(renders - settled).toBeLessThan(5);
    expect(settled).toBeLessThan(60);
  });
});
