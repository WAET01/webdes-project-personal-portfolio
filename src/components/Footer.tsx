export default function Footer() {
  return (
    <footer className="border-t border-neutral-200/80 px-4 sm:px-6 lg:px-8 py-8 mt-8">
      <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
        <div>
          <p className="text-zinc-700 font-medium">Chingiz Tureyev</p>
          <p>Introduction to Web Design · Kozybayev University</p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a href="#about" className="hover:text-zinc-900 transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-zinc-900 transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-zinc-900 transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-zinc-900 transition-colors">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}