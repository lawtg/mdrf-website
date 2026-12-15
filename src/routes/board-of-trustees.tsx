import { createFileRoute } from "@tanstack/react-router";

import { BoardOfTrusteesPage, SiteLayout } from "@/components/site/site";

export const Route = createFileRoute("/board-of-trustees")({
  head: () => ({
    meta: [
      { title: "Board of Trustees | MDRF" },
      { name: "description", content: "Meet the Board of Trustees of the Michael Dato Relief Foundation — the leaders who provide governance, accountability, and strategic direction for our mission." },
      { property: "og:title", content: "Board of Trustees | MDRF" },
      { property: "og:description", content: "Meet the Board of Trustees of the Michael Dato Relief Foundation — the leaders who provide governance, accountability, and strategic direction for our mission." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BoardOfTrusteesRoute,
});

function BoardOfTrusteesRoute() {
  return <SiteLayout><BoardOfTrusteesPage /></SiteLayout>;
}
