import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Website Unavailable" },
      { name: "robots", content: "noindex, nofollow" },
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
