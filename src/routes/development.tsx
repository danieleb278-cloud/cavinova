import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/development")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/science", statusCode: 301, replace: true });
  },
});
