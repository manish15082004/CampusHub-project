import { Profiler } from "react";
import { render } from "@testing-library/react";
import { QueryClient } from "@tanstack/react-query";
import { RouterProvider, createHashHistory, createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "./routeTree.gen";

describe("standalone demo app", () => {
  it("renders the admin panel without re-rendering forever", async () => {
    const { supabase } = await import("@/integrations/supabase/client");
    await supabase.auth.signInWithPassword({ email: "faculty@demo.test", password: "demo1234" });
    window.location.hash = "#/faculty";
    const router = createRouter({ routeTree, history: createHashHistory(), context: { queryClient: new QueryClient() }, defaultPreloadStaleTime: 0 });
    let renders = 0;
    const view = render(<Profiler id="app" onRender={() => { renders++; }}><RouterProvider router={router} /></Profiler>);
    await new Promise((r) => setTimeout(r, 3000));
    const settled = renders;
    await new Promise((r) => setTimeout(r, 1000));
    console.log("renders", settled, renders, view.container.textContent?.slice(0, 120));
    expect(renders - settled).toBeLessThan(5);
  }, 20000);
});
