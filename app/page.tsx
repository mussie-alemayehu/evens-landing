export default function Home() {
  return (
    <main className="flex min-h-screen items-center px-6 py-24 sm:px-10">
      <section className="mx-auto flex w-full max-w-4xl flex-col gap-12 rounded-[2rem] border border-black/10 bg-white p-8 shadow-sm sm:p-12">
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-black/45">
            Project foundation
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-black sm:text-5xl">
            The project is set up and ready for the real landing page build.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-black/70 sm:text-lg">
            Core metadata, robots, sitemap, manifest, and a custom not-found
            page are in place. Visual direction and product content can be
            layered on top next.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            "App Router baseline",
            "Tailwind 4 retained",
            "SEO conventions wired",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-black/10 bg-black/[0.02] px-5 py-4 text-sm font-medium text-black/75"
            >
              {item}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
