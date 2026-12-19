import { Bot, Code2, Cpu, ExternalLink, FolderGit2, Globe, Workflow } from 'lucide-react';
import type { ReactNode } from 'react';
import { useState } from 'react';
import {
  FEATURED_CASE_STUDY,
  INITIAL_PROJECTS,
  PROJECT_COVERS,
  PROJECT_FILTERS,
} from '../../data/portfolio';
import type { ProjectCategory } from '../../types/portfolio';
import { FeaturedCaseStudy } from './FeaturedCaseStudy';

type FilterValue = ProjectCategory | 'all';

const CATEGORY_ICONS: Record<ProjectCategory, ReactNode> = {
  python: <Code2 className="h-8 w-8 text-purple-300/90" aria-hidden="true" />,
  web: <Globe className="h-8 w-8 text-fuchsia-300/90" aria-hidden="true" />,
  apis: <Cpu className="h-8 w-8 text-violet-300/90" aria-hidden="true" />,
  ia: <Bot className="h-8 w-8 text-purple-200/90" aria-hidden="true" />,
  n8n: <Workflow className="h-8 w-8 text-indigo-300/90" aria-hidden="true" />,
};

const STATUS_LABELS = {
  plantilla: 'Ejemplo · Placeholder',
  'en-desarrollo': 'En desarrollo',
  completado: 'Completado',
} as const;

const PUBLISHED_PROJECTS = INITIAL_PROJECTS.filter((project) => project.status !== 'plantilla');

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>('all');

  const filteredProjects =
    selectedCategory === 'all'
      ? PUBLISHED_PROJECTS
      : PUBLISHED_PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="proyectos"
      aria-labelledby="projects-heading"
      className="relative border-t border-purple-500/10 bg-[#080511] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Encabezado */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-purple-400">
              Portafolio
            </p>
            <h2
              id="projects-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Proyectos y Caso Práctico
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Implementación destacada de arquitectura full-stack y automatización orientada a
              resolver flujos reales.
            </p>
          </div>

          {PUBLISHED_PROJECTS.length > 0 && (
            <div
              role="group"
              aria-label="Filtrar proyectos por categoría"
              className="flex flex-wrap gap-2"
            >
              {PROJECT_FILTERS.map((filter) => {
                const isActive = selectedCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(filter.id)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-md shadow-purple-900/40'
                        : 'border border-purple-500/20 bg-purple-500/5 text-slate-300 hover:border-purple-400/45 hover:bg-purple-500/10 hover:text-white'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Caso práctico destacado: AutoGestión Pro */}
        <FeaturedCaseStudy caseStudy={FEATURED_CASE_STUDY} />

        {/* Catálogo adicional (se muestra automáticamente al agregar proyectos reales) */}
        {PUBLISHED_PROJECTS.length > 0 && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const cover = PROJECT_COVERS[project.category];
              const hasLinks = Boolean(project.demoUrl || project.repoUrl);

              return (
                <article
                  key={project.id}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-purple-500/15 bg-[#0e0a1a]/80 transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-400/50 hover:shadow-xl hover:shadow-purple-950/50"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-b from-purple-500/15 via-transparent to-fuchsia-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div
                    role="img"
                    aria-label={`Vista previa visual de ${project.title}`}
                    className={`relative flex h-44 items-center justify-center overflow-hidden border-b border-purple-500/15 bg-gradient-to-br ${cover.gradient}`}
                  >
                    <div
                      aria-hidden="true"
                      className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60"
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute h-28 w-28 rounded-full ${cover.glow} blur-2xl transition-transform duration-500 group-hover:scale-125`}
                    />

                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-400/25 bg-[#0b0716]/70 shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                      {CATEGORY_ICONS[project.category]}
                    </div>

                    <span className="absolute top-3 left-3 rounded-full border border-purple-400/25 bg-[#0b0716]/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-purple-200 backdrop-blur-sm">
                      {cover.label}
                    </span>

                    <span className="absolute top-3 right-3 rounded-full border border-purple-500/25 bg-purple-950/70 px-2.5 py-0.5 font-mono text-[10px] text-purple-200/90 backdrop-blur-sm">
                      {STATUS_LABELS[project.status]}
                    </span>
                  </div>

                  <div className="relative flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-purple-200">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6">
                      <ul
                        aria-label={`Tecnologías de ${project.title}`}
                        className="flex flex-wrap gap-2"
                      >
                        {project.stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-purple-500/15 bg-purple-500/10 px-2.5 py-0.5 font-mono text-[11px] text-purple-200"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      {hasLinks && (
                        <div className="mt-5 flex items-center gap-3 border-t border-purple-500/15 pt-4">
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Ver demo de ${project.title}`}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600/20 px-3 py-1.5 text-xs font-medium text-purple-200 transition-colors hover:bg-purple-600/35 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Demo</span>
                            </a>
                          )}
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Ver repositorio en GitHub de ${project.title}`}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/25 bg-purple-500/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-purple-400/50 hover:bg-purple-500/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                            >
                              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>GitHub</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
