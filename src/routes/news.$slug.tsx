import { createFileRoute } from "@tanstack/react-router";

import { ArticlePage, SiteLayout } from "@/components/site/site";

export const Route = createFileRoute("/news/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `Article | MDRF News & Stories` },
      { name: "description", content: "Read news and stories from the Michael Dato Relief Foundation's work empowering the less privileged." },
      { property: "og:title", content: `Article | MDRF News & Stories` },
      { property: "og:description", content: "Read news and stories from the Michael Dato Relief Foundation's work empowering the less privileged." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArticleRoute,
});

function ArticleRoute() {
  return <SiteLayout><ArticlePage /></SiteLayout>;
}
