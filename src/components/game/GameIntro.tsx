import { Play } from 'lucide-react';
import { useEffect } from 'react';
import { UI_TRANSLATIONS } from '../../data/translations';
import { useLanguage } from '../../hooks/useLanguage';
import { useSound } from '../../hooks/useSound';

interface GameIntroProps {
  onStart: () => void;
}

export function GameIntro({ onStart }: GameIntroProps) {
  const { language, setLanguage } = useLanguage();
  const { playSfx } = useSound();
  const t = UI_TRANSLATIONS[language].gameIntro;
  const navT = UI_TRANSLATIONS[language].nav;

  const handleStart = () => {
    playSfx('start');
    onStart();
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;

      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'BUTTON' || activeTag === 'A') return;

      if (event.key === ' ') {
        event.preventDefault();
      }
      playSfx('start');
      onStart();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onStart, playSfx]);

  return (
    <main className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#FFF0D9] text-[#393044]">
      {/* Retícula de fondo sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(57,48,68,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(57,48,68,0.05) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Centro protagonista primero en orden DOM para que Tab llegue directo a START */}
      <section
        aria-labelledby="game-intro-title"
        className="relative z-10 mx-auto my-auto flex w-full max-w-2xl flex-col items-center px-4 py-10 text-center"
      >
        <div className="pixel-card w-full max-w-md rounded-2xl bg-[#FFF8EC] px-6 py-10 sm:px-10 sm:py-12">
          <h1
            id="game-intro-title"
            className="font-[family-name:var(--font-pixel)] text-4xl font-bold tracking-wider text-[#393044] sm:text-5xl"
          >
            {t.title}
          </h1>

          <p className="mt-3 text-sm font-medium text-[#5C506B] sm:text-base">
            {t.subtitle}
          </p>

          <div className="mt-8 flex flex-col items-center">
            <button
              type="button"
              onClick={handleStart}
              className="pixel-btn inline-flex min-h-[52px] min-w-[190px] cursor-pointer items-center justify-center gap-3 rounded-md bg-[#393044] px-8 py-3 font-[family-name:var(--font-pixel)] text-base font-bold tracking-widest text-[#FFF0D9] hover:bg-[#4c405a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#393044]"
            >
              <Play
                className="h-4 w-4 animate-pulse fill-[#BDEBD8] text-[#BDEBD8] motion-reduce:animate-none"
                aria-hidden="true"
              />
              <span>{t.startButton}</span>
            </button>

            <span className="mt-4 font-mono text-[11px] tracking-wider text-[#5C506B]">
              [ ENTER / SPACE ]
            </span>
          </div>
        </div>
      </section>

      {/* Barra superior mínima: visualmente arriba (order-first), después de START en Tab */}
      <header className="relative z-10 order-first mx-auto flex w-full max-w-6xl items-center justify-end px-4 pt-5 sm:px-6">
        <div
          role="group"
          aria-label={navT.languageToggleAria}
          className="inline-flex overflow-hidden rounded-md border-2 border-[#393044] bg-[#FFF8EC] shadow-[2px_2px_0_#393044]"
        >
          <button
            type="button"
            onClick={() => setLanguage('es')}
            aria-pressed={language === 'es'}
            className={`min-h-[44px] min-w-[44px] cursor-pointer px-3 font-[family-name:var(--font-pixel)] text-[10px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044] ${
              language === 'es'
                ? 'bg-[#BDEBD8] text-[#393044]'
                : 'text-[#393044]/75 hover:bg-[#FFF0D9]'
            }`}
          >
            ES
          </button>
          <button
            type="button"
            onClick={() => setLanguage('en')}
            aria-pressed={language === 'en'}
            className={`min-h-[44px] min-w-[44px] cursor-pointer border-l-2 border-[#393044] px-3 font-[family-name:var(--font-pixel)] text-[10px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044] ${
              language === 'en'
                ? 'bg-[#BFA8F3] text-[#393044]'
                : 'text-[#393044]/75 hover:bg-[#FFF0D9]'
            }`}
          >
            EN
          </button>
        </div>
      </header>

      {/* Horizonte pixel art en la base de la pantalla */}
      <div aria-hidden="true" className="relative w-full overflow-hidden">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="xMidYMax slice"
          className="block h-20 w-full sm:h-28"
          shapeRendering="crispEdges"
        >
          <g className="animate-cloud-drift-far">
            <rect x="110" y="20" width="66" height="12" fill="#FFF8EC" />
            <rect x="128" y="10" width="32" height="10" fill="#FFF8EC" />
            <rect x="860" y="16" width="76" height="12" fill="#FFF8EC" />
            <rect x="880" y="6" width="36" height="10" fill="#FFF8EC" />
          </g>
          <g className="animate-mote-float">
            <rect x="360" y="26" width="5" height="5" fill="#FFD477" />
            <rect x="740" y="22" width="5" height="5" fill="#BFA8F3" />
          </g>
          <polygon points="-20,100 120,38 260,100" fill="#BFA8F3" stroke="#393044" strokeWidth="3" />
          <polygon points="190,100 340,26 490,100" fill="#FFBD9C" stroke="#393044" strokeWidth="3" />
          <polygon points="690,100 845,32 1000,100" fill="#BFA8F3" stroke="#393044" strokeWidth="3" />
          <polygon points="940,100 1080,44 1220,100" fill="#FFBD9C" stroke="#393044" strokeWidth="3" />
          <rect x="-20" y="98" width="1240" height="8" fill="#BDEBD8" />
          <rect x="-20" y="106" width="1240" height="16" fill="#FFBD9C" />
          <line x1="-20" y1="98" x2="1220" y2="98" stroke="#393044" strokeWidth="3" />
        </svg>
      </div>
    </main>
  );
}
