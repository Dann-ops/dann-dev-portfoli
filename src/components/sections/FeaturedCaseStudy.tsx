import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Info,
  Maximize2,
  Play,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CaseStudyEvidenceGroup, FeaturedCaseStudyData } from '../../types/portfolio';

type EvidenceFilter = CaseStudyEvidenceGroup | 'all';

const EVIDENCE_TABS: ReadonlyArray<{ id: EvidenceFilter; label: string }> = [
  { id: 'all', label: 'Todas' },
  { id: 'roles', label: 'Roles' },
  { id: 'automatizaciones', label: 'Automatizaciones' },
];

interface FeaturedCaseStudyProps {
  caseStudy: FeaturedCaseStudyData;
}

export function FeaturedCaseStudy({ caseStudy }: FeaturedCaseStudyProps) {
  const [activeTab, setActiveTab] = useState<EvidenceFilter>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const visibleEvidences =
    activeTab === 'all'
      ? caseStudy.evidences
      : caseStudy.evidences.filter((item) => item.group === activeTab);

  const safeIndex = selectedIndex < visibleEvidences.length ? selectedIndex : 0;
  const activeEvidence = visibleEvidences[safeIndex];

  const handleTabChange = (tab: EvidenceFilter) => {
    setActiveTab(tab);
    setSelectedIndex(0);
  };

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + visibleEvidences.length) % visibleEvidences.length);
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % visibleEvidences.length);
  };

  useEffect(() => {
    if (!lightboxOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      } else if (event.key === 'ArrowLeft' && visibleEvidences.length > 1) {
        setSelectedIndex(
          (prev) => (prev - 1 + visibleEvidences.length) % visibleEvidences.length,
        );
      } else if (event.key === 'ArrowRight' && visibleEvidences.length > 1) {
        setSelectedIndex((prev) => (prev + 1) % visibleEvidences.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, visibleEvidences.length]);

  return (
    <article
      aria-labelledby="featured-case-title"
      className="relative overflow-hidden rounded-3xl border border-purple-500/25 bg-[#0e0a1a]/85 p-6 shadow-2xl shadow-purple-950/40 sm:p-8 lg:p-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-purple-500/15 via-transparent to-fuchsia-500/10"
      />

      <div className="relative grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Columna de información */}
        <div className="lg:col-span-5">
          <span className="inline-flex items-center rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 font-mono text-[11px] font-medium text-purple-200">
            {caseStudy.badge}
          </span>

          <h3
            id="featured-case-title"
            className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {caseStudy.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {caseStudy.subtitle}
          </p>

          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-purple-500/15 bg-[#090612]/80 p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-purple-300">
                Problema
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{caseStudy.problem}</p>
            </div>

            <div className="rounded-xl border border-purple-500/15 bg-[#090612]/80 p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-fuchsia-300">
                Solución
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{caseStudy.solution}</p>
            </div>
          </div>

          {/* Aclaración de proyecto práctico */}
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-purple-500/20 bg-purple-950/30 px-3.5 py-2.5 text-xs leading-relaxed text-purple-200/90">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-purple-300" aria-hidden="true" />
            <span>{caseStudy.ownershipNote}</span>
          </p>

          {/* Stack tecnológico */}
          <ul
            aria-label={`Tecnologías de ${caseStudy.title}`}
            className="mt-5 flex flex-wrap gap-2"
          >
            {caseStudy.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-purple-500/20 bg-purple-500/10 px-2.5 py-1 font-mono text-xs text-purple-200"
              >
                {tech}
              </li>
            ))}
          </ul>

          {/* Acciones: PDF y Video opcional */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={caseStudy.pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 transition-all duration-300 hover:-translate-y-0.5 hover:from-purple-500 hover:to-fuchsia-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Consultar PDF</span>
            </a>

            {caseStudy.videoUrl && (
              <a
                href={caseStudy.videoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-5 py-2.5 text-sm font-medium text-purple-100 transition-colors hover:border-purple-400/60 hover:bg-purple-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Ver video</span>
              </a>
            )}
          </div>
        </div>

        {/* Columna de galería de evidencias */}
        <div className="lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Filtrar evidencias de AutoGestión Pro"
              className="flex flex-wrap gap-2"
            >
              {EVIDENCE_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleTabChange(tab.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 ${
                      isActive
                        ? 'bg-purple-600 text-white'
                        : 'border border-purple-500/20 bg-purple-500/5 text-slate-300 hover:border-purple-400/45 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-xs text-slate-400">
              {safeIndex + 1} / {visibleEvidences.length}
            </span>
          </div>

          {/* Imagen principal */}
          {activeEvidence && (
            <div className="overflow-hidden rounded-2xl border border-purple-500/20 bg-[#090612]">
              <div className="group relative aspect-[16/10] w-full overflow-hidden bg-[#07050d]">
                <img
                  src={activeEvidence.imageUrl}
                  alt={`${activeEvidence.title} — ${activeEvidence.caption}`}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Ampliar captura: ${activeEvidence.title}`}
                  className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-purple-400/35 bg-[#090612]/85 px-3 py-1.5 text-xs font-medium text-purple-100 backdrop-blur-sm transition-colors hover:border-purple-400 hover:bg-purple-600/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ampliar</span>
                </button>
              </div>

              <div className="border-t border-purple-500/15 px-4 py-3">
                <p className="text-sm font-semibold text-white">{activeEvidence.title}</p>
                <p className="mt-0.5 text-xs text-slate-400">{activeEvidence.caption}</p>
              </div>
            </div>
          )}

          {/* Miniaturas */}
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {visibleEvidences.map((item, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-pressed={isSelected}
                  className={`overflow-hidden rounded-xl border text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 ${
                    isSelected
                      ? 'border-purple-400 bg-purple-500/15 shadow-md shadow-purple-950/50'
                      : 'border-purple-500/15 bg-[#090612]/70 opacity-75 hover:border-purple-400/40 hover:opacity-100'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#07050d]">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="truncate px-2 py-1.5 font-mono text-[11px] text-slate-200">
                    {item.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox accesible */}
      {lightboxOpen && activeEvidence && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-purple-500/30 bg-[#0b0716] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-purple-500/15 px-4 py-3 sm:px-6">
              <div>
                <h4 id="lightbox-title" className="text-sm font-semibold text-white sm:text-base">
                  {activeEvidence.title}
                </h4>
                <p className="text-xs text-slate-400">{activeEvidence.caption}</p>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Cerrar vista ampliada"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-purple-500/25 bg-purple-500/10 text-slate-200 transition-colors hover:border-purple-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex max-h-[75vh] items-center justify-center bg-[#06040b] p-2 sm:p-4">
              <img
                src={activeEvidence.imageUrl}
                alt={`${activeEvidence.title} — ${activeEvidence.caption}`}
                className="max-h-[70vh] w-auto rounded-lg object-contain"
              />

              {visibleEvidences.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Evidencia anterior"
                    className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-purple-500/30 bg-[#0b0716]/85 text-white transition-colors hover:border-purple-400 hover:bg-purple-600/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Siguiente evidencia"
                    className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-purple-500/30 bg-[#0b0716]/85 text-white transition-colors hover:border-purple-400 hover:bg-purple-600/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
