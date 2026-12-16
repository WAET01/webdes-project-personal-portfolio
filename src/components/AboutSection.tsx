export default function AboutSection() {
  return (
    <section id="about" className="px-4 sm:px-6 lg:px-8 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900">
            About
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            A bit about me and what I'm studying.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-white p-6 border border-neutral-200/80">
            <h3 className="text-base font-medium text-zinc-900 mb-4">
              Education
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-zinc-900">Kozybayev University</p>
                <p className="text-sm text-zinc-600">2nd Year, Computer Science</p>
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-900">College Diploma</p>
                <p className="text-sm text-zinc-600">
                  Information Security Systems (06120200) · Information Security Technician
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-900">Introduction to Web Design</p>
                <p className="text-sm text-zinc-600">Coursework covering Topics 1–7</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 border border-neutral-200/80">
            <h3 className="text-base font-medium text-zinc-900 mb-4">
              What I Do
            </h3>
            <p className="text-sm text-zinc-600 leading-relaxed mb-4">
              I'm learning web development with HTML, CSS, React, Next.js and Tailwind. I studied information security in college before university, so I try to write clean and structured code.
            </p>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Below you can see my projects from the Web Design course - they work on mobile, tablet and desktop.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}