import { createFileRoute } from "@tanstack/react-router";

import { HomePage, SiteLayout } from "@/components/site/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WAFFOGAD | Building Conscious Communities" },
      { name: "description", content: "Walad Foundation for Growth and Development promotes open governance, democracy, community consciousness, partnerships, and sustainable development." },
      { property: "og:title", content: "WAFFOGAD | Building Conscious Communities" },
      { property: "og:description", content: "Walad Foundation for Growth and Development promotes open governance, democracy, community consciousness, partnerships, and sustainable development." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IndexPage,
});

function IndexPage() {
  return <SiteLayout><HomePage /></SiteLayout>;
}