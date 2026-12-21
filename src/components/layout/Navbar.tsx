import { RotateCcw, Terminal } from 'lucide-react';
import { UI_TRANSLATIONS, WORLD_LOCATIONS } from '../../data/translations';
import { useLanguage } from '../../hooks/useLanguage';
import type { LocationId } from '../../types/portfolio';

interface NavbarProps {
  selectedLocationId: LocationId;
  showLocationPill?: boolean;
  onReturnToIntro: () => void;
}

export function Navbar({
  selectedLocationId,
  showLocationPill = true,
  onReturnToIntro,
}: NavbarProps) {
  const { language, setLanguage } = useLanguage();
  const navT = UI_TRANSLATIONS[language].nav;
  const introT = UI_TRANSLATIONS[language].gameIntro;

  const activeLocation =
    WORLD_LOCATIONS.find((loc) => loc.id === selectedLocationId) ?? WORLD_LOCATIONS[0];

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#393044] bg-[#FFF0D9]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-2.5 py-2.5 sm:gap-3 sm:px-6">
        {/* Marca */}
        <button
          type="button"
          onClick={onReturnToIntro}
          className="group flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 text-sm font-bold tracking-tight text-[#393044] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044] sm:gap-2.5"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border-2 border-[#393044] bg-[#BFA8F3] text-[#393044] shadow-[2px_2px_0_#393044] transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 sm:h-8 sm:w-8">
            <Terminal className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </span>
          <span className="font-mono text-xs font-bold tracking-tight sm:text-sm">
            dann<span className="text-[#6D4FC2]">.dev</span>
          </span>
        </button>

        {/* Indicador minimalista de ubicación en el mundo (solo en WorldMap para no duplicar con LevelScene) */}
        {showLocationPill && (
          <div
            aria-live="polite"
            className="hidden items-center gap-2 rounded-md border-2 border-[#393044] bg-[#FFF8EC] px-3 py-1 sm:inline-flex"
          >
            <span
              className="h-2.5 w-2.5 rounded-xs border border-[#393044]"
              style={{ backgroundColor: activeLocation.accentColor }}
              aria-hidden="true"
            />
            <span className="font-[family-name:var(--font-pixel)] text-[10px] font-bold text-[#393044]">
              {activeLocation.label[language]}
            </span>
            <span className="font-mono text-[11px] text-[#5C506B]">
              · {activeLocation.landmark[language]}
            </span>
          </div>
        )}

        {/* Controles HUD: Volver a Intro + Selector ES/EN */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onReturnToIntro}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-md border-2 border-[#393044] bg-[#FFF8EC] px-2 py-1 font-[family-name:var(--font-pixel)] text-[9px] font-bold text-[#393044] shadow-[2px_2px_0_#393044] transition-colors hover:bg-[#FFBD9C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044] sm:gap-1.5 sm:px-3 sm:text-[10px]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{introT.backToIntro}</span>
          </button>

          <div
            role="group"
            aria-label={navT.languageToggleAria}
            className="inline-flex overflow-hidden rounded-md border-2 border-[#393044] bg-[#FFF8EC] shadow-[2px_2px_0_#393044]"
          >
            <button
              type="button"
              onClick={() => setLanguage('es')}
              aria-pressed={language === 'es'}
              className={`min-h-[44px] min-w-[44px] cursor-pointer px-2.5 font-[family-name:var(--font-pixel)] text-[10px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044] ${
                language === 'es'
                  ? 'bg-[#BDEBD8] text-[#393044]'
                  : 'text-[#393044]/70 hover:bg-[#FFF0D9] hover:text-[#393044]'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[44px] min-w-[44px] cursor-pointer border-l-2 border-[#393044] px-2.5 font-[family-name:var(--font-pixel)] text-[10px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044] ${
                language === 'en'
                  ? 'bg-[#BFA8F3] text-[#393044]'
                  : 'text-[#393044]/70 hover:bg-[#FFF0D9] hover:text-[#393044]'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
