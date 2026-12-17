import { createRoot } from "react-dom/client";
import { QueryClient } from "@tanstack/react-query";
import { RouterProvider, createHashHistory, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import "../src/styles.css";

const queryClient = new QueryClient();
const router = createRouter({
  routeTree,
  history: createHashHistory(),
  context: { queryClient },
  scrollRestoration: true,
  defaultPreloadStaleTime: 0,
});

// The root route's <html> shell is for server rendering. Here the page already exists, so drop the shell
// (rendering <html> inside a <div> is invalid HTML) and keep the document title in sync ourselves.
const root = (router.routesById as Record<string, { options: { shellComponent?: unknown } }>)["__root__"];
if (root) root.options.shellComponent = undefined;
router.subscribe("onResolved", () => {
  for (const match of [...router.state.matches].reverse()) {
    const title = (match.meta as { title?: string }[] | undefined)?.find((m) => m?.title)?.title;
    if (title) { document.title = title; return; }
  }
});

createRoot(document.getElementById("root")!).render(<RouterProvider router={router} />);
