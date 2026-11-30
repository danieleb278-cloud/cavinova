import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("gives Our Vision its own page without reviving Development", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/vision").at(-1)?.routeId).toBe("/vision");
  });

  it("redirects legacy Collections to consolidated Products and the preserved serum quiz", async () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
      history: createMemoryHistory({ initialEntries: ["/collections"] }),
    });
    await router.load();
    expect(router.state.location.pathname).toBe("/platform");
    expect(router.state.location.hash).toBe("serum-match");
    expect(router.state.matches.at(-1)?.routeId).toBe("/platform");
  });

  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("redirects the retired Development URL to Science before rendering", async () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
      history: createMemoryHistory({ initialEntries: ["/development"] }),
    });
    await router.load();
    expect(router.state.location.pathname).toBe("/science");
    expect(router.state.matches.at(-1)?.routeId).toBe("/science");
  });
});
