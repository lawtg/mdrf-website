import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Website Suspended" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: SuspensionPage,
});

function SuspensionPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-950 px-5 text-center">
      {/* Warning icon */}
      <div className="mb-8 grid size-20 place-items-center rounded-full bg-red-500/10 text-red-400">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      </div>

      {/* Heading */}
      <h1 className="font-bold text-3xl text-white sm:text-4xl">
        This Website Has Been Suspended
      </h1>

      {/* Message */}
      <p className="mt-5 max-w-md text-base leading-7 text-gray-400">
        Access to this website has been temporarily taken down pending resolution of an outstanding obligation with the developer.
      </p>
      <p className="mt-3 max-w-md text-base leading-7 text-gray-400">
        If you are the website owner, please contact the developer immediately to restore access.
      </p>

      {/* Divider */}
      <div className="my-8 h-px w-24 bg-gray-700" />

      {/* Contact */}
      <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
        Contact the developer
      </p>
      <a
        href="https://wa.me/2349035062181"
        target="_blank"
        rel="noreferrer"
        className="mt-3 text-base font-semibold text-red-400 hover:text-red-300 transition-colors"
      >
        WhatsApp: 09035062181
      </a>

      {/* Footer note */}
      <p className="mt-12 text-xs text-gray-600">
        © {new Date().getFullYear()} — Website development by ThankGod Lawrence
      </p>
    </div>
  );
}
