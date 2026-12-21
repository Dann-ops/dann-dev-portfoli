import {
  Atom,
  BookOpen,
  Box,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  HardDrive,
  Palette,
  Server,
  Wind,
  Workflow,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { LOCALIZED_TECH_GROUPS, UI_TRANSLATIONS } from '../../data/translations';
import { useLanguage } from '../../hooks/useLanguage';
import { useSound } from '../../hooks/useSound';
import type { TechCategoryId } from '../../types/portfolio';

const TECH_ICONS: Record<string, ReactNode> = {
  Python: <Code2 className="h-4 w-4 text-[#393044]" aria-hidden="true" />,
  HTML: <FileCode2 className="h-4 w-4 text-[#393044]" aria-hidden="true" />,
  CSS: <Palette className="h-4 w-4 text-[#393044]" aria-hidden="true" />,
  React: <Atom className="h-4 w-4 text-[#393044]" aria-hidden="true" />,
  Vite: <Zap className="h-4 w-4 text-[#393044]" aria-hidden="true" />,
  'Tailwind CSS': <Wind className="h-4 w-4 text-[#393044]" aria-hidden="true" />,
  FastAPI: <Server className="h-4 w-4 text-[#393044]" aria-hidden="true" />,
  SQLite: <HardDrive className="h-4 w-4 text-[#393044]" aria-hidden="true" />,
  PostgreSQL: <Database className="h-4 w-4 text-[#393044]" aria-hidden="true" />,
  n8n: <Workflow className="h-4 w-4 text-[#393044]" aria-hidden="true" />,
  Docker: <Box className="h-4 w-4 text-[#393044]" aria-hidden="true" />,
  Git: <GitBranch className="h-4 w-4 text-[#393044]" aria-hidden="true" />,
};

const TOME_COLORS: Record<TechCategoryId, string> = {
  lenguajes: 'bg-[#BFA8F3]',
  frontend: 'bg-[#BDEBD8]',
  backend: 'bg-[#FFBD9C]',
  'bases-de-datos': 'bg-[#BFA8F3]',
  herramientas: 'bg-[#F28F83]',
};

export function TechnologiesSection() {
  const { language } = useLanguage();
  const { playSfx } = useSound();
  const t = UI_TRANSLATIONS[language].skills;
  const [activeCategory, setActiveCategory] = useState<TechCategoryId>('lenguajes');

  const selectedGroup =
    LOCALIZED_TECH_GROUPS.find((g) => g.id === activeCategory) ?? LOCALIZED_TECH_GROUPS[0];

  return (
    <section
      id="tecnologias"
      aria-labelledby="technologies-heading"
      className="bg-[#FFF0D9] py-5 sm:py-6"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Cabecera de la Biblioteca */}
        <div className="mb-4 flex flex-col justify-between gap-2 border-b-2 border-[#393044]/20 pb-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded border-2 border-[#393044] bg-[#BDEBD8] px-2 py-0.5 font-[family-name:var(--font-pixel)] text-[9px] font-bold uppercase tracking-wider text-[#393044] shadow-[2px_2px_0_#393044]">
              {t.eyebrow}
            </span>
            <h1
              id="technologies-heading"
              className="mt-1.5 text-xl font-bold tracking-tight text-[#393044] sm:text-2xl"
            >
              {t.heading}
            </h1>
          </div>

          <p className="max-w-md text-xs leading-snug text-[#5C506B]">
            {t.subtitle}
          </p>
        </div>

        {/* Estantería interactiva de tomos + Cuadrícula de categoría seleccionada */}
        <div className="grid gap-4 lg:grid-cols-12 lg:items-start">
          {/* Selector de categorías (Lenguajes activo por defecto) */}
          <aside className="pixel-card rounded-lg bg-[#FFF8EC] p-3.5 lg:col-span-4">
            <div className="mb-2.5 flex items-center justify-between border-b-2 border-[#393044]/15 pb-2">
              <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-pixel)] text-[9px] font-bold uppercase text-[#393044]">
                <BookOpen className="h-3.5 w-3.5 text-[#393044]" aria-hidden="true" />
                <span>{t.collectionLabel}</span>
              </span>
              <span className="font-mono text-[10px] font-semibold text-[#5C506B]">
                {LOCALIZED_TECH_GROUPS.length}
              </span>
            </div>

            <div role="group" aria-label={t.collectionLabel} className="space-y-1.5">
              {LOCALIZED_TECH_GROUPS.map((group, idx) => {
                const isSelected = activeCategory === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      playSfx('select');
                      setActiveCategory(group.id);
                    }}
                    className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-md border-2 border-[#393044] px-3 py-1.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044] ${
                      isSelected
                        ? `${TOME_COLORS[group.id]} -translate-x-0.5 shadow-[2px_2px_0_#393044]`
                        : 'bg-[#FFF0D9] hover:bg-white'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`h-5 w-1.5 rounded-xs border border-[#393044] ${TOME_COLORS[group.id]}`}
                        aria-hidden="true"
                      />
                      <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#5C506B]">
                        0{idx + 1}
                      </span>
                      <span className="text-xs font-bold text-[#393044]">
                        {group.label[language]}
                      </span>
                    </span>
                    <span className="rounded border border-[#393044] bg-[#FFF8EC] px-1.5 py-0.5 font-[family-name:var(--font-pixel)] text-[9px] font-bold text-[#393044]">
                      {group.items.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Cuadrícula compacta inmediata de las tecnologías de la categoría activa */}
          <div className="pixel-card overflow-hidden rounded-lg bg-[#FFF8EC] lg:col-span-8">
            <div className="flex items-center justify-between border-b-2 border-[#393044] bg-[#393044] px-4 py-2.5 text-[#FFF0D9]">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-xs border border-[#FFF0D9] ${TOME_COLORS[selectedGroup.id]}`}
                  aria-hidden="true"
                />
                <h2 className="font-[family-name:var(--font-pixel)] text-[10px] uppercase tracking-wider text-[#BDEBD8]">
                  {selectedGroup.label[language]}
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[#FFBD9C]">
                {selectedGroup.items.length}{' '}
                {selectedGroup.items.length === 1
                  ? language === 'es'
                    ? 'tecnología'
                    : 'technology'
                  : language === 'es'
                    ? 'tecnologías'
                    : 'technologies'}
              </span>
            </div>

            <div className="p-4">
              {selectedGroup.note && (
                <p className="mb-3 text-xs leading-snug text-[#5C506B]">
                  {selectedGroup.note[language]}
                </p>
              )}

              <ul
                aria-label={selectedGroup.label[language]}
                className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {selectedGroup.items.map((tech) => (
                  <li
                    key={tech.name}
                    className="flex items-start gap-2.5 rounded-md border-2 border-[#393044] bg-[#FFF0D9] p-3 shadow-[2px_2px_0_#393044]"
                  >
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded border-2 border-[#393044] ${TOME_COLORS[selectedGroup.id]}`}
                    >
                      {TECH_ICONS[tech.name] ?? (
                        <span className="font-[family-name:var(--font-pixel)] text-[9px] font-bold text-[#393044]">
                          {tech.badge}
                        </span>
                      )}
                    </span>

                    <div className="min-w-0">
                      <h3 className="text-sm font-bold leading-tight text-[#393044]">
                        {tech.name}
                      </h3>
                      <p className="mt-1 text-xs leading-snug text-[#5C506B]">
                        {tech.use[language]}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
