import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { UI_TRANSLATIONS, WORLD_LOCATIONS } from '../../data/translations';
import { useLanguage } from '../../hooks/useLanguage';
import { useSound } from '../../hooks/useSound';
import type { LocationId } from '../../types/portfolio';
import { Footer } from '../layout/Footer';
import { AboutSection } from '../sections/AboutSection';
import { ContactSection } from '../sections/ContactSection';
import { HeroSection } from '../sections/HeroSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { TechnologiesSection } from '../sections/TechnologiesSection';

interface LevelSceneProps {
  locationId: LocationId;
  onReturnToMap: () => void;
  onSelectLocation: (id: LocationId) => void;
}

export function LevelScene({
  locationId,
  onReturnToMap,
  onSelectLocation,
}: LevelSceneProps) {
  const { language } = useLanguage();
  const { playSfx } = useSound();
  const t = UI_TRANSLATIONS[language].levelScene;
  const returnBtnRef = useRef<HTMLButtonElement>(null);

  const currentIndex = WORLD_LOCATIONS.findIndex((loc) => loc.id === locationId);
  const safeIndex = currentIndex >= 0 ? currentIndex : 0;
  const locationMeta = WORLD_LOCATIONS[safeIndex];
  const prevLocation =
    WORLD_LOCATIONS[(safeIndex - 1 + WORLD_LOCATIONS.length) % WORLD_LOCATIONS.length];
  const nextLocation = WORLD_LOCATIONS[(safeIndex + 1) % WORLD_LOCATIONS.length];

  const handleReturn = () => {
    playSfx('back');
    onReturnToMap();
  };

  const handleSwitchScene = (id: LocationId) => {
    playSfx('select');
    onSelectLocation(id);
  };

  // Enfoca el botón de retorno al abrir la escena para accesibilidad por teclado
  useEffect(() => {
    returnBtnRef.current?.focus();
  }, [locationId]);

  // Escape regresa al mapa, respetando siempre la prioridad del Lightbox o detalle de inventario abierto
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const openOverlay = document.querySelector(
        '[role="dialog"][aria-modal="true"], [data-inventory-detail="true"]',
      );
      if (openOverlay) return;
      playSfx('back');
      onReturnToMap();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onReturnToMap, playSfx]);

  return (
    <div
      role="region"
      aria-label={`${t.sceneRegionAria}: ${locationMeta.label[language]}`}
      className="animate-fade-in-up min-h-[calc(100vh-64px)] bg-[#FFF0D9]"
    >
      {/* Barra contextual de escena con retorno siempre visible */}
      <div className="sticky top-[64px] z-30 border-b-2 border-[#393044] bg-[#FFF8EC]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6">
          <button
            ref={returnBtnRef}
            type="button"
            onClick={handleReturn}
            className="pixel-btn inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md bg-[#393044] px-3 py-2 font-[family-name:var(--font-pixel)] text-[10px] font-bold text-[#FFF0D9] hover:bg-[#4c405a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044] sm:gap-2 sm:px-4 sm:text-[11px]"
          >
            <ArrowLeft className="h-4 w-4 text-[#BDEBD8]" aria-hidden="true" />
            <span>{t.returnToMap}</span>
          </button>

          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="truncate rounded border-2 border-[#393044] px-2 py-1 font-[family-name:var(--font-pixel)] text-[9px] font-bold text-[#393044] sm:px-2.5 sm:text-[10px]"
              style={{ backgroundColor: locationMeta.accentColor }}
            >
              {locationMeta.label[language]} · {locationMeta.landmark[language]}
            </span>
            <span className="hidden font-mono text-[11px] text-[#5C506B] sm:inline">
              {t.escHint}
            </span>
          </div>
        </div>
      </div>

      {/* Contenido de la escena */}
      <main>
        {locationId === 'my-world' && <HeroSection />}
        {locationId === 'inventory' && <ProjectsSection />}
        {locationId === 'character' && <AboutSection />}
        {locationId === 'skill-library' && <TechnologiesSection />}
        {locationId === 'final-portal' && <ContactSection />}
      </main>

      {/* Navegación Anterior / Siguiente entre escenas */}
      <nav
        aria-label={t.sceneNavAria}
        className="border-t-2 border-[#393044]/20 bg-[#FFF8EC] py-4"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => handleSwitchScene(prevLocation.id)}
            aria-label={`${t.prevScene}: ${prevLocation.label[language]}`}
            className="pixel-btn inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#FFF0D9] px-3.5 py-2 text-xs font-bold text-[#393044] hover:bg-[#BDEBD8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044]"
          >
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate font-[family-name:var(--font-pixel)] text-[10px]">
              {prevLocation.label[language]}
            </span>
          </button>

          <button
            type="button"
            onClick={handleReturn}
            className="hidden min-h-[44px] cursor-pointer items-center rounded-md border-2 border-[#393044]/40 bg-[#FFF0D9] px-3 py-2 font-[family-name:var(--font-pixel)] text-[9px] font-bold text-[#393044] transition-colors hover:border-[#393044] hover:bg-[#FFBD9C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044] sm:inline-flex"
          >
            {t.returnToMap}
          </button>

          <button
            type="button"
            onClick={() => handleSwitchScene(nextLocation.id)}
            aria-label={`${t.nextScene}: ${nextLocation.label[language]}`}
            className="pixel-btn inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#FFF0D9] px-3.5 py-2 text-xs font-bold text-[#393044] hover:bg-[#BFA8F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044]"
          >
            <span className="truncate font-[family-name:var(--font-pixel)] text-[10px]">
              {nextLocation.label[language]}
            </span>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <Footer />
    </div>
  );
}
