import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { UI_TRANSLATIONS, WORLD_LOCATIONS } from '../../data/translations';
import { useLanguage } from '../../hooks/useLanguage';
import { useSound } from '../../hooks/useSound';
import type { GamePhase, LocationId } from '../../types/portfolio';

interface WorldMapProps {
  selectedLocationId: LocationId;
  cameraPhase: Extract<GamePhase, 'map' | 'entering' | 'exiting'>;
  restoreFocus: boolean;
  onEnterLocation: (id: LocationId) => void;
}

const LANDMARK_ART: Record<LocationId, ReactNode> = {
  'my-world': (
    <svg viewBox="0 0 40 40" className="h-12 w-12 sm:h-14 sm:w-14" shapeRendering="crispEdges" aria-hidden="true">
      <polygon points="20,4 4,18 36,18" fill="#F28F83" stroke="#393044" strokeWidth="2.5" />
      <rect x="8" y="18" width="24" height="16" fill="#FFF8EC" stroke="#393044" strokeWidth="2.5" />
      <rect x="16" y="23" width="8" height="11" fill="#FFBD9C" stroke="#393044" strokeWidth="2" />
      <rect x="11" y="21" width="4" height="4" fill="#BDEBD8" stroke="#393044" strokeWidth="1.5" />
      <rect x="25" y="21" width="4" height="4" fill="#BDEBD8" stroke="#393044" strokeWidth="1.5" />
      <rect x="26" y="6" width="4" height="7" fill="#393044" />
    </svg>
  ),
  inventory: (
    <svg viewBox="0 0 40 40" className="h-12 w-12 sm:h-14 sm:w-14" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="6" y="12" width="28" height="22" fill="#BFA8F3" stroke="#393044" strokeWidth="2.5" />
      <rect x="6" y="12" width="28" height="8" fill="#FFBD9C" stroke="#393044" strokeWidth="2.5" />
      <rect x="17" y="17" width="6" height="7" fill="#FFD477" stroke="#393044" strokeWidth="2" />
      <rect x="10" y="24" width="4" height="4" fill="#BDEBD8" />
      <rect x="26" y="24" width="4" height="4" fill="#BDEBD8" />
    </svg>
  ),
  character: (
    <svg viewBox="0 0 40 40" className="h-12 w-12 sm:h-14 sm:w-14" shapeRendering="crispEdges" aria-hidden="true">
      <polygon points="18,6 4,32 32,32" fill="#FFBD9C" stroke="#393044" strokeWidth="2.5" />
      <polygon points="18,16 11,32 25,32" fill="#393044" />
      <polygon points="18,20 14,32 22,32" fill="#FFF0D9" />
      <rect x="30" y="28" width="6" height="4" fill="#393044" />
      <rect x="31" y="22" width="4" height="6" fill="#F28F83" className="animate-mote-float" />
      <rect x="32" y="24" width="2" height="3" fill="#FFD477" />
    </svg>
  ),
  'skill-library': (
    <svg viewBox="0 0 40 40" className="h-12 w-12 sm:h-14 sm:w-14" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="7" y="10" width="26" height="24" fill="#FFF8EC" stroke="#393044" strokeWidth="2.5" />
      <polygon points="20,3 5,11 35,11" fill="#BFA8F3" stroke="#393044" strokeWidth="2.5" />
      <rect x="11" y="15" width="4" height="12" fill="#BDEBD8" stroke="#393044" strokeWidth="1.5" />
      <rect x="18" y="14" width="4" height="13" fill="#FFBD9C" stroke="#393044" strokeWidth="1.5" />
      <rect x="25" y="16" width="4" height="11" fill="#F28F83" stroke="#393044" strokeWidth="1.5" />
      <rect x="9" y="29" width="22" height="5" fill="#393044" />
    </svg>
  ),
  'final-portal': (
    <svg viewBox="0 0 40 40" className="h-12 w-12 sm:h-14 sm:w-14" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="9" y="5" width="22" height="29" fill="#BFA8F3" stroke="#393044" strokeWidth="2.5" />
      <rect x="13" y="9" width="14" height="25" fill="#393044" />
      <rect x="15" y="11" width="10" height="19" fill="#FFD477" className="animate-pulse-glow" />
      <rect x="18" y="15" width="4" height="11" fill="#FFF8EC" />
      <rect x="5" y="32" width="30" height="4" fill="#BDEBD8" stroke="#393044" strokeWidth="2" />
    </svg>
  ),
};

export function WorldMap({
  selectedLocationId,
  cameraPhase,
  restoreFocus,
  onEnterLocation,
}: WorldMapProps) {
  const { language } = useLanguage();
  const { playSfx } = useSound();
  const t = UI_TRANSLATIONS[language].worldMap;
  const desktopBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const mobileBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const selectedLocation =
    WORLD_LOCATIONS.find((loc) => loc.id === selectedLocationId) ?? WORLD_LOCATIONS[0];

  useEffect(() => {
    if (!restoreFocus || cameraPhase !== 'map') return;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    const target = isDesktop
      ? desktopBtnRefs.current[selectedLocationId]
      : mobileBtnRefs.current[selectedLocationId];
    target?.focus();
  }, [restoreFocus, cameraPhase, selectedLocationId]);

  const isEntering = cameraPhase === 'entering';
  const isExiting = cameraPhase === 'exiting';

  const desktopCameraStyle: React.CSSProperties = {
    transformOrigin: `${selectedLocation.coords.xPct}% ${selectedLocation.coords.yPct}%`,
    transform: isEntering ? 'scale(2.15)' : isExiting ? 'scale(1.35)' : 'scale(1)',
    opacity: isEntering ? 0.12 : 1,
    transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease',
  };

  const mobileCameraStyle: React.CSSProperties = {
    transformOrigin: `${selectedLocation.mobileCoords.xPct}% ${selectedLocation.mobileCoords.yPct}%`,
    transform: isEntering ? 'scale(1.65)' : isExiting ? 'scale(1.25)' : 'scale(1)',
    opacity: isEntering ? 0.12 : 1,
    transition: 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease',
  };

  return (
    <main className="mx-auto flex min-h-[calc(100vh-64px)] w-full max-w-7xl items-center justify-center px-3 py-4 sm:px-6 sm:py-6">
      {/* ============================================================
          ESCRITORIO & TABLET (md+): ESCENARIO 2D POR CAPAS INDEPENDIENTES
          (Cámara estable sin desplazamiento por mouse; profundidad por planos)
         ============================================================ */}
      <section
        aria-label={t.ariaLabel}
        className="pixel-card relative hidden w-full overflow-hidden rounded-xl bg-[#FFF0D9] md:block"
      >
        <div
          style={desktopCameraStyle}
          className="relative w-full overflow-hidden will-change-transform motion-reduce:transform-none! motion-reduce:transition-none! md:h-[60vh] md:min-h-[480px] lg:aspect-[16/9] lg:h-auto lg:max-h-[calc(100vh-110px)]"
        >
          {/* PLANO 1: Cielo, sol pixel y nubes altas lejanas (velocidad lenta) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #FFF0D9 0%, #FFF8EC 52%, #FFBD9C33 100%)',
            }}
          />
          <svg
            viewBox="0 0 1200 675"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            {/* Sol pixel con halo sutil */}
            <rect x="1008" y="42" width="66" height="66" fill="#FFBD9C" opacity="0.38" className="animate-pulse-glow" />
            <rect x="1021" y="55" width="40" height="40" fill="#FFD477" stroke="#393044" strokeWidth="2.5" />

            {/* Nubes lejanas (plano cielo alto) */}
            <g className="animate-cloud-drift-far" opacity="0.9">
              <rect x="70" y="58" width="96" height="16" fill="#FFF8EC" />
              <rect x="94" y="44" width="48" height="14" fill="#FFF8EC" />
              <rect x="510" y="42" width="112" height="16" fill="#FFF8EC" />
              <rect x="540" y="28" width="52" height="14" fill="#FFF8EC" />
              <rect x="850" y="76" width="82" height="14" fill="#FFF8EC" />
              <rect x="870" y="64" width="42" height="12" fill="#FFF8EC" />
            </g>
          </svg>

          {/* PLANO 2: Cordillera lejana y neblina de valle con deriva independiente */}
          <svg
            viewBox="0 0 1200 675"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            {/* Picos lejanos lavanda con facetas de sombra */}
            <polygon points="-40,420 120,185 280,420" fill="#BFA8F3" stroke="#393044" strokeWidth="3" />
            <polygon points="120,185 200,305 155,420 280,420" fill="#A88FE3" opacity="0.55" />

            <polygon points="210,420 390,136 570,420" fill="#BFA8F3" stroke="#393044" strokeWidth="3" />
            <polygon points="362,170 390,136 418,170 402,178 390,166 378,178" fill="#FFF8EC" />

            <polygon points="490,420 680,166 870,420" fill="#BFA8F3" stroke="#393044" strokeWidth="3" />
            <polygon points="680,166 775,295 730,420 870,420" fill="#A88FE3" opacity="0.5" />

            <polygon points="790,420 960,144 1130,420" fill="#BFA8F3" stroke="#393044" strokeWidth="3" />
            <polygon points="935,174 960,144 985,174 970,180 960,170 950,180" fill="#FFF8EC" />
            <polygon points="1030,420 1160,205 1260,420" fill="#BFA8F3" stroke="#393044" strokeWidth="3" />

            {/* Neblina suave entre cordillera y colinas */}
            <g className="animate-mist-drift">
              <rect x="40" y="348" width="240" height="18" fill="#FFF8EC" opacity="0.65" />
              <rect x="410" y="336" width="290" height="20" fill="#FFF8EC" opacity="0.55" />
              <rect x="820" y="344" width="260" height="18" fill="#FFF8EC" opacity="0.6" />
            </g>

            {/* Nubes medias más rápidas */}
            <g className="animate-cloud-drift-near">
              <rect x="270" y="112" width="84" height="14" fill="#FFF8EC" stroke="#393044" strokeWidth="1.5" />
              <rect x="292" y="100" width="40" height="12" fill="#FFF8EC" />
              <rect x="720" y="82" width="90" height="14" fill="#FFF8EC" stroke="#393044" strokeWidth="1.5" />
            </g>
          </svg>

          {/* PLANO 3: Terreno escalonado, mesetas, estanque animado y camino continuo */}
          <svg
            viewBox="0 0 1200 675"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            {/* Colinas melocotón */}
            <path
              d="M -30 460 Q 150 360 320 415 T 680 390 T 1040 410 T 1240 395 L 1240 685 L -30 685 Z"
              fill="#FFBD9C"
              stroke="#393044"
              strokeWidth="3"
            />
            {/* Valle menta */}
            <path
              d="M -30 492 Q 190 442 380 475 T 760 455 T 1240 480 L 1240 685 L -30 685 Z"
              fill="#BDEBD8"
              stroke="#393044"
              strokeWidth="3"
            />

            {/* Mesetas elevadas con borde superior diferenciado */}
            <g>
              <rect x="315" y="285" width="165" height="72" fill="#FFBD9C" stroke="#393044" strokeWidth="3" />
              <rect x="315" y="285" width="165" height="14" fill="#BFA8F3" stroke="#393044" strokeWidth="2.5" />
              <rect x="755" y="272" width="175" height="78" fill="#FFBD9C" stroke="#393044" strokeWidth="3" />
              <rect x="755" y="272" width="175" height="14" fill="#BDEBD8" stroke="#393044" strokeWidth="2.5" />
            </g>

            {/* Estanque pixel con reflejos y barras de luz animadas */}
            <g>
              <rect x="455" y="538" width="172" height="36" rx="4" fill="#9F8AD9" stroke="#393044" strokeWidth="2.5" />
              <rect x="461" y="542" width="160" height="24" fill="#BFA8F3" />
              <rect x="478" y="547" width="46" height="4" fill="#FFF8EC" className="animate-water-shimmer-a" />
              <rect x="548" y="555" width="42" height="4" fill="#FFF8EC" className="animate-water-shimmer-b" />
              <rect x="496" y="562" width="28" height="3" fill="#BDEBD8" className="animate-water-shimmer-a" />
            </g>

            {/* Camino continuo conectando los 5 destinos */}
            <path
              d="M 168 420 C 240 420, 300 320, 396 302 C 480 296, 530 446, 624 446 C 720 446, 760 296, 840 288 C 920 288, 960 398, 1044 398"
              fill="none"
              stroke="#FFF8EC"
              strokeWidth="18"
              strokeLinecap="round"
            />
            <path
              d="M 168 420 C 240 420, 300 320, 396 302 C 480 296, 530 446, 624 446 C 720 446, 760 296, 840 288 C 920 288, 960 398, 1044 398"
              fill="none"
              stroke="#393044"
              strokeWidth="3"
              strokeDasharray="10 8"
              strokeLinecap="round"
            />

            {/* Plataforma flotante ambiental */}
            <g className="animate-platform-bob">
              <rect x="558" y="192" width="84" height="14" fill="#FFBD9C" stroke="#393044" strokeWidth="2.5" />
              <rect x="558" y="192" width="84" height="5" fill="#BDEBD8" />
            </g>
          </svg>

          {/* PLANO 4: Primer plano con vegetación anclada, partículas y borde inferior */}
          <svg
            viewBox="0 0 1200 675"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <g className="animate-tree-sway">
              <rect x="66" y="472" width="10" height="24" fill="#393044" />
              <rect x="50" y="446" width="42" height="28" fill="#BDEBD8" stroke="#393044" strokeWidth="2.5" />
              <rect x="58" y="430" width="26" height="18" fill="#BDEBD8" stroke="#393044" strokeWidth="2.5" />
            </g>
            <g className="animate-tree-sway" style={{ animationDelay: '1.1s' }}>
              <rect x="262" y="508" width="10" height="22" fill="#393044" />
              <rect x="248" y="484" width="38" height="26" fill="#F28F83" stroke="#393044" strokeWidth="2.5" />
            </g>
            <g className="animate-tree-sway" style={{ animationDelay: '0.6s' }}>
              <rect x="720" y="500" width="10" height="24" fill="#393044" />
              <rect x="704" y="474" width="42" height="28" fill="#BDEBD8" stroke="#393044" strokeWidth="2.5" />
              <rect x="712" y="458" width="26" height="18" fill="#BDEBD8" stroke="#393044" strokeWidth="2.5" />
            </g>
            <g className="animate-tree-sway" style={{ animationDelay: '1.8s' }}>
              <rect x="1126" y="476" width="10" height="24" fill="#393044" />
              <rect x="1112" y="452" width="38" height="26" fill="#F28F83" stroke="#393044" strokeWidth="2.5" />
            </g>

            {/* Motas ambientales con relojes independientes */}
            <g className="animate-mote-float">
              <rect x="195" y="330" width="5" height="5" fill="#FFD477" />
              <rect x="640" y="370" width="5" height="5" fill="#FFD477" />
              <rect x="1080" y="320" width="6" height="6" fill="#FFD477" />
            </g>
            <g className="animate-mote-float-alt">
              <rect x="440" y="230" width="5" height="5" fill="#FFF8EC" />
              <rect x="910" y="220" width="5" height="5" fill="#BDEBD8" />
              <rect x="330" y="410" width="4" height="4" fill="#FFF8EC" />
            </g>

            {/* Borde inferior de tierra + matas de pasto */}
            <rect x="-20" y="614" width="1240" height="64" fill="#FFBD9C" />
            <line x1="-20" y1="614" x2="1220" y2="614" stroke="#393044" strokeWidth="3" />
            <rect x="120" y="606" width="14" height="8" fill="#BDEBD8" stroke="#393044" strokeWidth="2" />
            <rect x="380" y="606" width="18" height="8" fill="#BDEBD8" stroke="#393044" strokeWidth="2" />
            <rect x="860" y="606" width="16" height="8" fill="#BDEBD8" stroke="#393044" strokeWidth="2" />
          </svg>

          {/* 5 Landmarks interactivos con señales visuales animadas */}
          {WORLD_LOCATIONS.map((loc) => {
            const isSelected = loc.id === selectedLocationId;
            return (
              <button
                key={loc.id}
                ref={(el) => {
                  desktopBtnRefs.current[loc.id] = el;
                }}
                type="button"
                disabled={cameraPhase !== 'map'}
                onClick={() => {
                  playSfx('select');
                  onEnterLocation(loc.id);
                }}
                aria-label={`${loc.label[language]} (${loc.landmark[language]}): ${loc.subtitle[language]}`}
                style={{ left: `${loc.coords.xPct}%`, top: `${loc.coords.yPct}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer flex flex-col items-center gap-1 rounded-lg p-1.5 transition-transform duration-150 hover:-translate-y-[56%] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#393044]"
              >
                {/* Señal animada de interacción sobre cada landmark */}
                <span
                  aria-hidden="true"
                  className={`animate-indicator-bob inline-flex h-4 w-4 items-center justify-center rounded-xs border-2 border-[#393044] font-[family-name:var(--font-pixel)] text-[8px] font-bold text-[#393044] shadow-[1px_1px_0_#393044] transition-transform ${
                    isSelected
                      ? 'bg-[#FFD477]'
                      : 'bg-[#FFF8EC] opacity-85 group-hover:bg-[#FFD477] group-hover:opacity-100'
                  }`}
                >
                  ▼
                </span>

                <div
                  className={`rounded-lg border-2 p-1 transition-all duration-150 ${
                    isSelected
                      ? 'md:animate-interactive-pulse border-[#393044] bg-[#FFF8EC]/95 shadow-[3px_3px_0_#393044]'
                      : 'border-[#393044]/35 bg-[#FFF8EC]/70 group-hover:border-[#393044] group-hover:bg-[#FFF8EC] group-hover:shadow-[3px_3px_0_#393044]'
                  }`}
                >
                  {LANDMARK_ART[loc.id]}
                </div>

                <span
                  className="whitespace-nowrap rounded-md border-2 border-[#393044] px-2 py-0.5 font-[family-name:var(--font-pixel)] text-[9px] font-bold text-[#393044] shadow-[2px_2px_0_#393044] transition-colors lg:px-2.5 lg:text-[10px]"
                  style={{ backgroundColor: isSelected ? loc.accentColor : '#FFF8EC' }}
                >
                  {loc.label[language]}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ============================================================
          MÓVIL (< md): MUNDO VERTICAL CONTINUO SIN TEXTO LARGO
         ============================================================ */}
      <section
        aria-label={t.ariaLabel}
        className="pixel-card relative w-full overflow-hidden rounded-xl bg-[#FFF0D9] md:hidden"
      >
        <div
          style={mobileCameraStyle}
          className="relative h-[calc(100vh-92px)] min-h-[580px] w-full overflow-hidden will-change-transform motion-reduce:transform-none! motion-reduce:transition-none!"
        >
          <svg
            viewBox="0 0 380 620"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <rect x="0" y="0" width="380" height="620" fill="#FFF0D9" />
            <rect x="288" y="18" width="48" height="48" fill="#FFBD9C" opacity="0.4" className="animate-pulse-glow" />
            <rect x="294" y="24" width="36" height="36" fill="#FFD477" stroke="#393044" strokeWidth="2.5" />
            <g className="animate-cloud-drift-far">
              <rect x="36" y="34" width="60" height="12" fill="#FFF8EC" />
              <rect x="50" y="24" width="32" height="10" fill="#FFF8EC" />
            </g>

            <polygon points="-20,175 80,65 180,175" fill="#BFA8F3" stroke="#393044" strokeWidth="2.5" />
            <polygon points="140,175 260,55 390,175" fill="#BFA8F3" stroke="#393044" strokeWidth="2.5" />

            <g className="animate-mist-drift">
              <rect x="20" y="152" width="120" height="12" fill="#FFF8EC" opacity="0.65" />
              <rect x="210" y="148" width="140" height="12" fill="#FFF8EC" opacity="0.6" />
            </g>

            <path
              d="M -10 170 Q 95 140 195 170 T 395 165 L 395 625 L -10 625 Z"
              fill="#FFBD9C"
              stroke="#393044"
              strokeWidth="2.5"
            />
            <path
              d="M -10 250 Q 120 220 220 255 T 395 245 L 395 625 L -10 625 Z"
              fill="#BDEBD8"
              stroke="#393044"
              strokeWidth="2.5"
            />

            <rect x="200" y="185" width="150" height="44" fill="#BFA8F3" stroke="#393044" strokeWidth="2.5" />
            <rect x="200" y="405" width="150" height="44" fill="#FFBD9C" stroke="#393044" strokeWidth="2.5" />

            {/* Estanque móvil con barras de luz */}
            <rect x="44" y="468" width="96" height="22" rx="3" fill="#9F8AD9" stroke="#393044" strokeWidth="2" />
            <rect x="56" y="475" width="30" height="3" fill="#FFF8EC" className="animate-water-shimmer-a" />
            <rect x="96" y="481" width="24" height="3" fill="#BDEBD8" className="animate-water-shimmer-b" />

            <path
              d="M 100 92 C 180 120, 275 150, 275 202 C 275 260, 105 265, 105 312 C 105 360, 275 370, 275 422 C 275 480, 190 500, 190 542"
              fill="none"
              stroke="#FFF8EC"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M 100 92 C 180 120, 275 150, 275 202 C 275 260, 105 265, 105 312 C 105 360, 275 370, 275 422 C 275 480, 190 500, 190 542"
              fill="none"
              stroke="#393044"
              strokeWidth="2.5"
              strokeDasharray="8 6"
              strokeLinecap="round"
            />

            <g className="animate-tree-sway">
              <rect x="36" y="395" width="8" height="18" fill="#393044" />
              <rect x="24" y="375" width="32" height="22" fill="#F28F83" stroke="#393044" strokeWidth="2" />
            </g>
            <g className="animate-tree-sway" style={{ animationDelay: '1s' }}>
              <rect x="326" y="305" width="8" height="18" fill="#393044" />
              <rect x="314" y="285" width="32" height="22" fill="#BDEBD8" stroke="#393044" strokeWidth="2" />
            </g>
            <g className="animate-mote-float-alt">
              <rect x="175" y="130" width="4" height="4" fill="#FFD477" />
              <rect x="65" y="250" width="4" height="4" fill="#FFF8EC" />
              <rect x="295" y="510" width="4" height="4" fill="#FFD477" />
            </g>
          </svg>

          {WORLD_LOCATIONS.map((loc) => {
            const isSelected = loc.id === selectedLocationId;
            return (
              <button
                key={loc.id}
                ref={(el) => {
                  mobileBtnRefs.current[loc.id] = el;
                }}
                type="button"
                disabled={cameraPhase !== 'map'}
                onClick={() => {
                  playSfx('select');
                  onEnterLocation(loc.id);
                }}
                aria-label={`${loc.label[language]} (${loc.landmark[language]}): ${loc.subtitle[language]}`}
                style={{ left: `${loc.mobileCoords.xPct}%`, top: `${loc.mobileCoords.yPct}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex min-h-[44px] cursor-pointer flex-col items-center gap-1 rounded-lg p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044] ${
                  isSelected ? 'z-20 scale-105' : 'z-10'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`animate-indicator-bob inline-flex h-3.5 w-3.5 items-center justify-center rounded-xs border border-[#393044] font-[family-name:var(--font-pixel)] text-[7px] font-bold text-[#393044] ${
                    isSelected ? 'bg-[#FFD477]' : 'bg-[#FFF8EC]'
                  }`}
                >
                  ▼
                </span>
                <div
                  className={`rounded-lg border-2 p-1 ${
                    isSelected
                      ? 'border-[#393044] bg-[#FFF8EC] shadow-[3px_3px_0_#393044]'
                      : 'border-[#393044]/75 bg-[#FFF8EC]/90 shadow-[2px_2px_0_#393044]'
                  }`}
                >
                  {LANDMARK_ART[loc.id]}
                </div>
                <span
                  className="whitespace-nowrap rounded border-2 border-[#393044] px-2 py-0.5 font-[family-name:var(--font-pixel)] text-[9px] font-bold text-[#393044] shadow-[2px_2px_0_#393044]"
                  style={{ backgroundColor: isSelected ? loc.accentColor : '#FFF8EC' }}
                >
                  {loc.label[language]}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
