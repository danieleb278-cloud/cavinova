import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/collections")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/platform", hash: "serum-match", statusCode: 301, replace: true });
  },
});
