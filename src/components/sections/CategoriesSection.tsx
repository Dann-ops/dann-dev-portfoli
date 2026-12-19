import { Bot, Code2, Cpu, Globe, Workflow } from 'lucide-react';
import type { ReactNode } from 'react';
import { CATEGORIES } from '../../data/portfolio';
import type { ProjectCategory } from '../../types/portfolio';

const CATEGORY_ICONS: Record<ProjectCategory, ReactNode> = {
  python: <Code2 className="h-5 w-5 text-purple-300" />,
  web: <Globe className="h-5 w-5 text-fuchsia-300" />,
  apis: <Cpu className="h-5 w-5 text-violet-300" />,
  ia: <Bot className="h-5 w-5 text-purple-300" />,
  n8n: <Workflow className="h-5 w-5 text-indigo-300" />,
};

export function CategoriesSection() {
  return (
    <section id="especialidades" aria-labelledby="categories-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-purple-400">
            Arquitectura & Stack
          </p>
          <h2
            id="categories-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Áreas de especialización
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Estructura preparada para organizar y escalar proyectos por dominio tecnológico.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="group relative overflow-hidden rounded-2xl border border-purple-500/15 bg-[#0e0a1a]/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/40"
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${category.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />
              <div className="relative">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/10">
                  {CATEGORY_ICONS[category.id]}
                </div>
                <h3 className="text-lg font-semibold text-white">{category.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {category.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
