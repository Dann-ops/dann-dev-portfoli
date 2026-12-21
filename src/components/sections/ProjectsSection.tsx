import { ArrowLeft, ExternalLink, FolderGit2, Lock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { INITIAL_PROJECTS } from '../../data/portfolio';
import { LOCALIZED_CASE_STUDY, UI_TRANSLATIONS } from '../../data/translations';
import { useLanguage } from '../../hooks/useLanguage';
import { useSound } from '../../hooks/useSound';
import type { Project } from '../../types/portfolio';
import { FeaturedCaseStudy } from './FeaturedCaseStudy';

const PUBLISHED_PROJECTS: Project[] = INITIAL_PROJECTS.filter(
  (project) => project.status !== 'plantilla',
);

const TOTAL_DISPLAY_SLOTS = 2;

export function ProjectsSection() {
  const { language } = useLanguage();
  const { playSfx } = useSound();
  const t = UI_TRANSLATIONS[language].projects;

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const selectedPublished = PUBLISHED_PROJECTS.find((p) => p.id === selectedProjectId);
  const emptySlotsCount = Math.max(0, TOTAL_DISPLAY_SLOTS - 1 - PUBLISHED_PROJECTS.length);

  // Escape cierra la vista de detalle para volver a la cuadrícula del inventario (si no hay Lightbox abierto)
  useEffect(() => {
    if (!selectedProjectId) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      setSelectedProjectId(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProjectId]);

  return (
    <section
      id="proyectos"
      aria-labelledby="projects-heading"
      className="relative bg-[#FFF0D9] py-8 sm:py-12"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {selectedProjectId === null ? (
          /* ============================================================
             VISTA 1: CUADRÍCULA COMPACTA DE INVENTARIO RPG
             ============================================================ */
          <div className="pixel-card rounded-xl bg-[#FFF8EC] p-5 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#393044]/15 pb-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded border-2 border-[#393044] bg-[#BFA8F3] px-2.5 py-0.5 font-[family-name:var(--font-pixel)] text-[10px] font-bold uppercase text-[#393044] shadow-[2px_2px_0_#393044]">
                  {t.eyebrow}
                </span>
                <h1 id="projects-heading" className="text-xl font-bold text-[#393044] sm:text-2xl">
                  {t.heading}
                </h1>
              </div>

              <span className="shrink-0 whitespace-nowrap font-[family-name:var(--font-pixel)] text-[10px] text-[#5C506B]">
                {1 + PUBLISHED_PROJECTS.length} / {TOTAL_DISPLAY_SLOTS}
              </span>
            </div>

            <div
              role="group"
              aria-label={t.slotsAriaLabel}
              className="mx-auto grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-[1.35fr_0.85fr] sm:items-center"
            >
              {/* Slot 01: AutoGestión Pro */}
              <button
                type="button"
                onClick={() => {
                  playSfx('select');
                  setSelectedProjectId(LOCALIZED_CASE_STUDY.id);
                }}
                className="group relative flex min-h-[190px] cursor-pointer flex-col items-center justify-between rounded-lg border-2 border-[#393044] bg-[#FFF0D9] p-4 text-center transition-all duration-150 hover:-translate-y-1 hover:bg-[#BFA8F3] hover:shadow-[4px_4px_0_#393044] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044] sm:aspect-[4/3]"
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#5C506B]">
                    01
                  </span>
                  <span className="rounded border border-[#393044] bg-[#BDEBD8] px-1.5 py-0.5 font-[family-name:var(--font-pixel)] text-[8px] font-bold text-[#393044]">
                    {language === 'es' ? 'ABRIR' : 'OPEN'}
                  </span>
                </div>

                <span className="flex h-12 w-12 items-center justify-center rounded-md border-2 border-[#393044] bg-[#FFF8EC] transition-transform duration-150 group-hover:scale-110">
                  <svg viewBox="0 0 16 16" className="h-7 w-7" shapeRendering="crispEdges" aria-hidden="true">
                    <rect x="2" y="4" width="12" height="9" fill="#393044" />
                    <rect x="3" y="5" width="10" height="3" fill="#FFBD9C" />
                    <rect x="3" y="9" width="10" height="3" fill="#BDEBD8" />
                    <rect x="7" y="7" width="2" height="3" fill="#FFF0D9" />
                  </svg>
                </span>

                <div className="w-full">
                  <span className="block truncate text-xs font-bold text-[#393044] sm:text-sm">
                    {LOCALIZED_CASE_STUDY.title}
                  </span>
                  <span className="mt-0.5 block font-mono text-[10px] text-[#5C506B]">
                    Full-Stack · n8n
                  </span>
                </div>
              </button>

              {/* Slots dinámicos para futuros proyectos reales */}
              {PUBLISHED_PROJECTS.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className="group flex aspect-square cursor-pointer flex-col items-center justify-between rounded-lg border-2 border-[#393044] bg-[#FFF0D9] p-3 text-center transition-all duration-150 hover:-translate-y-1 hover:bg-[#BDEBD8] hover:shadow-[4px_4px_0_#393044] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044]"
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#5C506B]">
                      0{idx + 2}
                    </span>
                    <span className="rounded border border-[#393044] bg-[#FFF8EC] px-1.5 py-0.5 font-[family-name:var(--font-pixel)] text-[8px] uppercase text-[#393044]">
                      {project.category}
                    </span>
                  </div>

                  <span className="flex h-12 w-12 items-center justify-center rounded-md border-2 border-[#393044] bg-[#FFBD9C]">
                    <FolderGit2 className="h-6 w-6 text-[#393044]" aria-hidden="true" />
                  </span>

                  <span className="w-full truncate text-xs font-bold text-[#393044] sm:text-sm">
                    {project.title}
                  </span>
                </button>
              ))}

              {/* Ranura compacta para próximo proyecto */}
              {Array.from({ length: emptySlotsCount }).map((_, idx) => (
                <div
                  key={`empty-${idx + 1}`}
                  aria-hidden="true"
                  className="flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[#393044]/30 bg-[#FFF0D9]/50 p-3 text-center opacity-70"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#5C506B]">
                      0{1 + PUBLISHED_PROJECTS.length + idx + 1}
                    </span>
                    <Lock className="h-4 w-4 text-[#5C506B]/60" />
                  </div>
                  <span className="font-[family-name:var(--font-pixel)] text-[8px] text-[#5C506B]">
                    {t.emptySlotTag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* ============================================================
             VISTA 2: DETALLE TÉCNICO SECUNDARIO DEL OBJETO SELECCIONADO
             ============================================================ */
          <div data-inventory-detail="true" className="animate-fade-in-up space-y-4">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  playSfx('back');
                  setSelectedProjectId(null);
                }}
                className="pixel-btn inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#FFF8EC] px-4 py-2 font-[family-name:var(--font-pixel)] text-[10px] font-bold text-[#393044] hover:bg-[#BFA8F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>
                  {language === 'es' ? 'Volver al Inventario' : 'Back to Inventory'}
                </span>
              </button>

              <span className="rounded border-2 border-[#393044] bg-[#BFA8F3] px-2.5 py-1 font-[family-name:var(--font-pixel)] text-[9px] font-bold text-[#393044]">
                SLOT 01
              </span>
            </div>

            {selectedProjectId === LOCALIZED_CASE_STUDY.id && (
              <FeaturedCaseStudy caseStudy={LOCALIZED_CASE_STUDY} />
            )}

            {selectedPublished && (
              <article className="pixel-card rounded-lg bg-[#FFF8EC] p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#393044]/15 pb-4">
                  <div>
                    <span className="rounded border border-[#393044] bg-[#BDEBD8] px-2 py-0.5 font-[family-name:var(--font-pixel)] text-[10px] uppercase text-[#393044]">
                      {selectedPublished.category}
                    </span>
                    <h2 className="mt-2 text-2xl font-bold text-[#393044]">
                      {selectedPublished.title}
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {selectedPublished.demoUrl && (
                      <a
                        href={selectedPublished.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="pixel-btn inline-flex items-center gap-1.5 rounded-md bg-[#393044] px-4 py-2 text-xs font-semibold text-[#FFF0D9]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Demo</span>
                      </a>
                    )}
                    {selectedPublished.repoUrl && (
                      <a
                        href={selectedPublished.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="pixel-btn inline-flex items-center gap-1.5 rounded-md bg-[#FFF0D9] px-4 py-2 text-xs font-semibold text-[#393044]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#5C506B]">
                  {selectedPublished.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {selectedPublished.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded border-2 border-[#393044] bg-[#FFF0D9] px-2.5 py-1 font-mono text-xs font-semibold text-[#393044]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
