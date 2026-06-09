import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-24">
      <div className="mx-auto flex w-full max-w-xl flex-col items-start gap-6 rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-black/50">
          404
        </p>
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-black">
            Page not found
          </h1>
          <p className="max-w-lg text-base leading-7 text-black/70">
            The page you requested does not exist or has moved. Use the link
            below to return to the homepage.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center rounded-full border border-black/10 px-5 text-sm font-medium text-black transition-colors hover:bg-black hover:text-white"
        >
          Back home
        </Link>
      </div>
    </main>
  );
}
