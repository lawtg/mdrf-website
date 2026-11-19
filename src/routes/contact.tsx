import { createFileRoute } from "@tanstack/react-router";

import { ContactPage, SiteLayout } from "@/components/site/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact MDRF | Start a Conversation" },
      { name: "description", content: "Contact the Michael Dato Relief Foundation by phone, email, or WhatsApp to learn about our work or explore partnership opportunities." },
      { property: "og:title", content: "Contact MDRF | Start a Conversation" },
      { property: "og:description", content: "Contact the Michael Dato Relief Foundation by phone, email, or WhatsApp to learn about our work or explore partnership opportunities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactRoute,
});

function ContactRoute() {
  return <SiteLayout><ContactPage /></SiteLayout>;
}
