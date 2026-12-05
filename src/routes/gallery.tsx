import { createFileRoute } from "@tanstack/react-router";

import { GalleryPage, SiteLayout } from "@/components/site/site";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Photo Gallery | MDRF" },
      { name: "description", content: "Photos from Michael Dato Relief Foundation programmes, outreach events, empowerment activities, and community work across Nigeria." },
      { property: "og:title", content: "Photo Gallery | MDRF" },
      { property: "og:description", content: "Photos from Michael Dato Relief Foundation programmes, outreach events, empowerment activities, and community work across Nigeria." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryRoute,
});

function GalleryRoute() {
  return <SiteLayout><GalleryPage /></SiteLayout>;
}
