import { createFileRoute } from "@tanstack/react-router";

import { NewsPage, SiteLayout } from "@/components/site/site";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Stories | MDRF" },
      { name: "description", content: "News, stories, and updates from the Michael Dato Relief Foundation's work with widows, orphans, and vulnerable communities." },
      { property: "og:title", content: "News & Stories | MDRF" },
      { property: "og:description", content: "News, stories, and updates from the Michael Dato Relief Foundation's work with widows, orphans, and vulnerable communities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NewsRoute,
});

function NewsRoute() {
  return <SiteLayout><NewsPage /></SiteLayout>;
}
