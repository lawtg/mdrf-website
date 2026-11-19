import { createFileRoute } from "@tanstack/react-router";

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
  component: SuspensionPage,
});

function SuspensionPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-950 px-5 text-center">
      <h1 className="text-3xl font-bold text-white sm:text-4xl">
        This website is no longer available.
      </h1>
      <p className="mt-4 text-base text-gray-400">
        Contact the developer.
      </p>
    </div>
  );
}
