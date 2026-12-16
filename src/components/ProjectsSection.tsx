"use client";

import { useState } from "react";
import { projects, categories } from "@/data/projects";
import { Project } from "@/types/project";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((item) => item.category === selectedCategory);

  const filterOptions = ["All", ...categories];

  return (
    <section id="projects" className="px-4 sm:px-6 lg:px-8 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900">
            Projects
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            Selected exercises and layouts built during the course.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter projects by category">
          {filterOptions.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-1.5 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 ${
                  isActive
                    ? "bg-zinc-900 text-white"
                    : "bg-white text-zinc-700 border border-neutral-200/80 hover:border-neutral-300"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onViewDetails={(item) => setSelectedProject(item)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-white p-10 text-center border border-neutral-200/80">
            <p className="text-sm text-zinc-600">No projects in this category yet.</p>
          </div>
        )}

        <p className="mt-6 text-xs text-zinc-500">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}