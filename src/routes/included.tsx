import { createFileRoute, redirect } from "@tanstack/react-router";

// Page from the earlier site design, retired in the Main Panel redesign (Dec 2026).
// Old links now land on the home page.
export const Route = createFileRoute("/included")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
