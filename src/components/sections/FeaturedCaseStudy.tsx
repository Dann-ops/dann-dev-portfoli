import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Info,
  Maximize2,
  Play,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { UI_TRANSLATIONS } from '../../data/translations';
import { useLanguage } from '../../hooks/useLanguage';
import type { CaseStudyEvidenceGroup, LocalizedFeaturedCaseStudyData } from '../../types/portfolio';

type EvidenceFilter = CaseStudyEvidenceGroup | 'all';

interface FeaturedCaseStudyProps {
  caseStudy: LocalizedFeaturedCaseStudyData;
}

export function FeaturedCaseStudy({ caseStudy }: FeaturedCaseStudyProps) {
  const { language } = useLanguage();
  const t = UI_TRANSLATIONS[language].projects;

  const [activeTab, setActiveTab] = useState<EvidenceFilter>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const evidenceTabs: ReadonlyArray<{ id: EvidenceFilter; label: string }> = [
    { id: 'all', label: t.tabs.all },
    { id: 'roles', label: t.tabs.roles },
    { id: 'automatizaciones', label: t.tabs.automatizaciones },
  ];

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

    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
        return;
      }
      if (event.key === 'ArrowLeft' && visibleEvidences.length > 1) {
        setSelectedIndex(
          (prev) => (prev - 1 + visibleEvidences.length) % visibleEvidences.length,
        );
        return;
      }
      if (event.key === 'ArrowRight' && visibleEvidences.length > 1) {
        setSelectedIndex((prev) => (prev + 1) % visibleEvidences.length);
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      lastFocusedRef.current?.focus();
    };
  }, [lightboxOpen, visibleEvidences.length]);

  return (
    <article
      aria-labelledby="featured-case-title"
      className="pixel-card overflow-hidden rounded-lg bg-[#FFF8EC]"
    >
      {/* Cabecera compacta del panel contextual */}
      <div className="flex flex-col justify-between gap-3 border-b-2 border-[#393044] bg-[#FFF8EC] p-4 sm:flex-row sm:items-center sm:px-5 sm:py-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded border-2 border-[#393044] bg-[#FFBD9C] px-2 py-0.5 font-[family-name:var(--font-pixel)] text-[9px] font-bold text-[#393044]">
              {caseStudy.badge[language]}
            </span>
            <h2 id="featured-case-title" className="text-lg font-bold text-[#393044] sm:text-xl">
              {caseStudy.title}
            </h2>
          </div>

          <p className="max-w-2xl text-xs leading-relaxed text-[#5C506B] sm:text-sm">
            {caseStudy.subtitle[language]}
          </p>

          <p className="inline-flex items-center gap-1.5 rounded border border-[#393044] bg-[#BDEBD8]/70 px-2.5 py-1 text-[11px] font-medium text-[#393044]">
            <Info className="h-3.5 w-3.5 shrink-0 text-[#393044]" aria-hidden="true" />
            <span>{caseStudy.ownershipNote[language]}</span>
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <a
            href={caseStudy.pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="pixel-btn inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#393044] px-3.5 py-2 text-xs font-semibold text-[#FFF0D9] hover:bg-[#4c405a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044]"
          >
            <FileText className="h-4 w-4 text-[#FFBD9C]" aria-hidden="true" />
            <span>{t.pdfCta}</span>
          </a>

          {caseStudy.videoUrl && (
            <a
              href={caseStudy.videoUrl}
              target="_blank"
              rel="noreferrer"
              className="pixel-btn inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#BFA8F3] px-3.5 py-2 text-xs font-semibold text-[#393044] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044]"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>{t.videoCta}</span>
            </a>
          )}
        </div>
      </div>

      {/* Galería compacta de evidencias: vista previa pequeña + 7 miniaturas; ampliación solo por Lightbox */}
      <div className="border-b-2 border-[#393044] bg-[#FFF0D9] p-4 sm:px-5 sm:py-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div
            role="group"
            aria-label={t.slotsAriaLabel}
            className="flex flex-wrap gap-1.5"
          >
            {evidenceTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleTabChange(tab.id)}
                  className={`min-h-[44px] cursor-pointer rounded-md border-2 border-[#393044] px-3 py-1.5 font-[family-name:var(--font-pixel)] text-[10px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044] ${
                    isActive
                      ? 'bg-[#BFA8F3] text-[#393044] shadow-[2px_2px_0_#393044]'
                      : 'bg-[#FFF8EC] text-[#393044]/80 hover:bg-[#BDEBD8] hover:text-[#393044]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <span className="rounded border-2 border-[#393044] bg-[#FFF8EC] px-2 py-0.5 font-[family-name:var(--font-pixel)] text-[10px] text-[#393044]">
            {t.evidenceCounterPrefix} {safeIndex + 1} / {visibleEvidences.length}
          </span>
        </div>

        <div className="grid gap-3.5 lg:grid-cols-12 lg:items-start">
          {/* Vista previa compacta (clic abre Lightbox) */}
          {activeEvidence && (
            <div className="overflow-hidden rounded-lg border-2 border-[#393044] bg-[#FFF8EC] shadow-[3px_3px_0_#393044] lg:col-span-5">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`${t.enlargeCta}: ${activeEvidence.title[language]}`}
                className="group relative block h-36 w-full cursor-pointer overflow-hidden bg-[#1e1926] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044] sm:h-40"
              >
                <img
                  src={activeEvidence.imageUrl}
                  alt={`${activeEvidence.title[language]} — ${activeEvidence.caption[language]}`}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                />
                <span className="pixel-btn absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded bg-[#FFF8EC] px-2.5 py-1 text-[11px] font-semibold text-[#393044] group-hover:bg-[#FFBD9C]">
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  <span>{t.enlargeCta}</span>
                </span>
              </button>

              <div className="flex items-start justify-between gap-2 border-t-2 border-[#393044] px-3 py-2">
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-[#393044]">
                    {activeEvidence.title[language]}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#5C506B]">
                    {activeEvidence.caption[language]}
                  </p>
                </div>
                <span className="shrink-0 rounded border border-[#393044] bg-[#BDEBD8] px-1.5 py-0.5 font-[family-name:var(--font-pixel)] text-[8px] font-bold uppercase text-[#393044]">
                  {activeEvidence.group}
                </span>
              </div>
            </div>
          )}

          {/* 7 miniaturas compactas */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-7">
            {visibleEvidences.map((item, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-pressed={isSelected}
                  className={`cursor-pointer overflow-hidden rounded-md border-2 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044] ${
                    isSelected
                      ? '-translate-y-0.5 border-[#393044] bg-[#BFA8F3] shadow-[2px_2px_0_#393044]'
                      : 'border-[#393044]/40 bg-[#FFF8EC] opacity-90 hover:-translate-y-0.5 hover:border-[#393044] hover:opacity-100'
                  }`}
                >
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#393044]/25 bg-[#1e1926]">
                    <img
                      src={item.imageUrl}
                      alt={item.title[language]}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="truncate px-2 py-1 font-mono text-[10px] font-semibold text-[#393044]">
                    {item.title[language]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Resumen breve: Problema, Solución, Stack y Características verificadas */}
      <div className="grid divide-y-2 divide-[#393044] bg-[#FFF8EC] lg:grid-cols-12 lg:divide-x-2 lg:divide-y-0">
        <div className="grid gap-4 p-4 sm:grid-cols-2 sm:px-5 sm:py-4 lg:col-span-7">
          <div>
            <h4 className="font-[family-name:var(--font-pixel)] text-[10px] uppercase tracking-wider text-[#393044]">
              {t.problemLabel}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5C506B]">
              {caseStudy.problem[language]}
            </p>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-pixel)] text-[10px] uppercase tracking-wider text-[#393044]">
              {t.solutionLabel}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5C506B]">
              {caseStudy.solution[language]}
            </p>
          </div>
        </div>

        <div className="space-y-3 p-4 sm:px-5 sm:py-4 lg:col-span-5">
          <div>
            <h4 className="font-[family-name:var(--font-pixel)] text-[10px] uppercase tracking-wider text-[#393044]">
              {t.featuresLabel}
            </h4>
            <ul className="mt-2 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
              {t.verifiedFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-1.5 text-[11px] leading-snug text-[#393044]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#393044]"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#393044]/20 pt-2.5">
            <h4 className="font-[family-name:var(--font-pixel)] text-[10px] uppercase tracking-wider text-[#393044]">
              {t.stackLabel}
            </h4>
            <ul
              aria-label={`${t.stackLabel} — ${caseStudy.title}`}
              className="mt-2 flex flex-wrap gap-1.5"
            >
              {caseStudy.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded border-2 border-[#393044] bg-[#FFF0D9] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#393044]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Lightbox accesible renderizado en portal sobre document.body */}
      {lightboxOpen &&
        activeEvidence &&
        createPortal(
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#393044]/85 p-3 backdrop-blur-xs sm:p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="pixel-card relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg bg-[#FFF8EC]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex shrink-0 items-center justify-between gap-3 border-b-2 border-[#393044] bg-[#FFF0D9] px-4 py-3 sm:px-6">
                <div className="min-w-0">
                  <h4 id="lightbox-title" className="truncate text-sm font-bold text-[#393044] sm:text-base">
                    {activeEvidence.title[language]}
                  </h4>
                  <p className="line-clamp-2 text-xs text-[#5C506B]">{activeEvidence.caption[language]}</p>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label={t.closeLightbox}
                  className="pixel-btn inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-md bg-[#F28F83] text-[#393044] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#1e1926] p-2 sm:p-4">
                <img
                  src={activeEvidence.imageUrl}
                  alt={`${activeEvidence.title[language]} — ${activeEvidence.caption[language]}`}
                  className="max-h-[72vh] w-auto max-w-full rounded object-contain"
                />

                {visibleEvidences.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label={t.prevEvidence}
                      className="pixel-btn absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md bg-[#FFF8EC] text-[#393044] hover:bg-[#BFA8F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF0D9] sm:left-3"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label={t.nextEvidence}
                      className="pixel-btn absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md bg-[#FFF8EC] text-[#393044] hover:bg-[#BFA8F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF0D9] sm:right-3"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </article>
  );
}
