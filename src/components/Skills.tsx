import { skills } from "@/data/skills";

export default function Skills() {
  const skillCategories = Array.from(new Set(skills.map((item) => item.category)));

  return (
    <section id="skills" className="px-4 sm:px-6 lg:px-8 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900">
            Skills
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            Tools and concepts from the course and my study projects.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div
              key={category}
              className="rounded-xl bg-white p-6 border border-neutral-200/80"
            >
              <h3 className="text-base font-medium text-zinc-900 mb-3">
                {category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <li
                      key={skill.id}
                      className="rounded-md bg-[#FAF9F6] px-2.5 py-1 text-xs font-medium text-zinc-700 border border-neutral-200/70"
                    >
                      {skill.name}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}