import { Project } from "@/types/project";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/30 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 border border-neutral-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg px-2.5 py-1.5 text-sm text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-zinc-900"
          aria-label="Close modal"
        >
          ✕
        </button>

        <span className="inline-block rounded-md bg-[#FAF9F6] px-2.5 py-1 text-xs font-medium text-zinc-600 border border-neutral-200/70 mb-3">
          {project.category}
        </span>

        <h2 id="modal-title" className="text-xl sm:text-2xl font-semibold text-zinc-900 mb-3">
          {project.title}
        </h2>

        <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-6">
          {project.longDescription}
        </p>

        <div>
          <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-500 mb-2.5">
            Technologies
          </h3>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md bg-[#FAF9F6] px-3 py-1 text-xs font-medium text-zinc-700 border border-neutral-200/70"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}