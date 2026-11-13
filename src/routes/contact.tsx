import { createFileRoute } from "@tanstack/react-router";

import { ContactPage, SiteLayout } from "@/components/site/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact WAFFOGAD | Start a Conversation" },
      { name: "description", content: "Contact WAFFOGAD in Ikirun, Osun State, Nigeria by phone, email, or WhatsApp." },
      { property: "og:title", content: "Contact WAFFOGAD | Start a Conversation" },
      { property: "og:description", content: "Contact WAFFOGAD in Ikirun, Osun State, Nigeria by phone, email, or WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactRoute,
});

function ContactRoute() {
  return <SiteLayout><ContactPage /></SiteLayout>;
}