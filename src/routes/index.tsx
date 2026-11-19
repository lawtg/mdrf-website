import { createFileRoute } from "@tanstack/react-router";

import { HomePage, SiteLayout } from "@/components/site/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MDRF | Empowering the Less Privileged" },
      { name: "description", content: "Michael Dato Relief Foundation empowers widows, orphans, and vulnerable children through skills acquisition, education support, and entrepreneurship to end poverty." },
      { property: "og:title", content: "MDRF | Empowering the Less Privileged" },
      { property: "og:description", content: "Michael Dato Relief Foundation empowers widows, orphans, and vulnerable children through skills acquisition, education support, and entrepreneurship to end poverty." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IndexPage,
});

function IndexPage() {
  return <SiteLayout><HomePage /></SiteLayout>;
}
