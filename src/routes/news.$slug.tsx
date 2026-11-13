import { createFileRoute } from "@tanstack/react-router";

import { ArticlePage, SiteLayout } from "@/components/site/site";

export const Route = createFileRoute("/news/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `Article | WAFFOGAD News & Insights` },
      { name: "description", content: "Read news and perspectives from the Walad Foundation for Growth and Development." },
      { property: "og:title", content: `Article | WAFFOGAD News & Insights` },
      { property: "og:description", content: "Read news and perspectives from the Walad Foundation for Growth and Development." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArticleRoute,
});

function ArticleRoute() {
  return <SiteLayout><ArticlePage /></SiteLayout>;
}