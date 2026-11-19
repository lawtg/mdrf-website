import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout, WorkPage } from "@/components/site/site";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Our Work | MDRF Focus Areas" },
      { name: "description", content: "Explore MDRF's work in skills acquisition, education support, and small business empowerment for widows, orphans, and vulnerable communities." },
      { property: "og:title", content: "Our Work | MDRF Focus Areas" },
      { property: "og:description", content: "Explore MDRF's work in skills acquisition, education support, and small business empowerment for widows, orphans, and vulnerable communities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkRoute,
});

function WorkRoute() {
  return <SiteLayout><WorkPage /></SiteLayout>;
}
