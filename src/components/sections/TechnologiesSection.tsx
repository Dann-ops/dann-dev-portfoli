import { Code2, Database, Layout, Server, Wrench } from 'lucide-react';
import type { ReactNode } from 'react';
import { TECH_GROUPS } from '../../data/portfolio';
import type { TechCategoryId } from '../../types/portfolio';

const GROUP_ICONS: Record<TechCategoryId, ReactNode> = {
  lenguajes: <Code2 className="h-5 w-5 text-purple-300" aria-hidden="true" />,
  frontend: <Layout className="h-5 w-5 text-fuchsia-300" aria-hidden="true" />,
  backend: <Server className="h-5 w-5 text-violet-300" aria-hidden="true" />,
  'bases-de-datos': <Database className="h-5 w-5 text-indigo-300" aria-hidden="true" />,
  herramientas: <Wrench className="h-5 w-5 text-purple-200" aria-hidden="true" />,
};

export function TechnologiesSection() {
  return (
    <section
      id="tecnologias"
      aria-labelledby="technologies-heading"
      className="relative overflow-hidden border-t border-purple-500/10 bg-[#080511] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-fuchsia-600/10 blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-purple-400">
            Stack Técnico
          </p>
          <h2
            id="technologies-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Tecnologías
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Lenguajes, frameworks, bases de datos y herramientas que utilizo en mi formación y
            desarrollo de proyectos.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_GROUPS.map((group) => (
            <article
              key={group.id}
              className="group relative overflow-hidden rounded-2xl border border-purple-500/15 bg-[#0e0a1a]/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/45 hover:shadow-xl hover:shadow-purple-950/40"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-purple-500/15 via-transparent to-fuchsia-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="relative">
                <div className="mb-5 flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/10">
                    {GROUP_ICONS[group.id]}
                  </span>
                  <h3 className="text-base font-semibold text-white">{group.label}</h3>
                </div>

                <ul aria-label={`Tecnologías de ${group.label}`} className="flex flex-wrap gap-2.5">
                  {group.items.map((tech) => (
                    <li
                      key={tech.name}
                      className="inline-flex items-center gap-2 rounded-xl border border-purple-500/20 bg-[#140e24]/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-purple-400/45 hover:text-white"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-purple-500/20 px-1 font-mono text-[10px] font-semibold text-purple-300"
                      >
                        {tech.badge}
                      </span>
                      <span>{tech.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
