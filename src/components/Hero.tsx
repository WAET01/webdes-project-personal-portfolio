export default function Hero() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-20 md:py-28">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-lg sm:text-xl text-zinc-500 mb-4">
          Hi, I'm
        </p>

        <h1 className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-4xl sm:text-6xl md:text-7xl font-bold text-zinc-900 tracking-tight mb-6">
          <span>Chingiz</span>
          <span className="inline-flex h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-black shadow-xs flex-shrink-0">
            <img
              src="/logo.png"
              alt="Chingiz Tureyev monogram logo"
              className="h-full w-full object-contain p-1.5"
            />
          </span>
          <span>Tureyev</span>
        </h1>

        <p className="text-lg sm:text-xl text-zinc-600 mb-5">
          Computer Science Student · Web Design
        </p>

        <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200/80 bg-white px-3.5 py-1 text-xs sm:text-sm text-zinc-600 mb-8">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
          <span>2nd Year, Kozybayev University</span>
        </div>

        <div className="mb-8">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-lg bg-zinc-900 px-7 py-3 text-sm sm:text-base font-medium text-white hover:bg-zinc-800 transition-colors"
          >
            Get in touch
          </a>
        </div>

        <p className="text-sm sm:text-base text-zinc-600 max-w-xl mx-auto leading-relaxed">
          I study Computer Science and build clean, responsive interfaces. This portfolio brings together my projects from the Introduction to Web Design course.
        </p>
      </div>
    </section>
  );
}