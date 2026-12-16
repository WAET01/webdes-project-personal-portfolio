import { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
}

export default function ProjectCard({ project, onViewDetails }: ProjectCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl bg-white p-6 border border-neutral-200/80 hover:border-neutral-300 transition-colors">
      <div>
        <span className="inline-block rounded-md bg-[#FAF9F6] px-2.5 py-1 text-xs font-medium text-zinc-600 border border-neutral-200/70 mb-4">
          {project.category}
        </span>

        <h3 className="text-lg font-medium text-zinc-900 mb-2">
          {project.title}
        </h3>

        <p className="text-sm text-zinc-600 leading-relaxed mb-6">
          {project.shortDescription}
        </p>
      </div>

      <div>
        <button
          type="button"
          onClick={() => onViewDetails(project)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 hover:text-amber-800 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        >
          <span>View details</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}