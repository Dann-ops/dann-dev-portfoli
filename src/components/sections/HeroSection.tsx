import { UI_TRANSLATIONS } from '../../data/translations';
import { useLanguage } from '../../hooks/useLanguage';

export function HeroSection() {
  const { language } = useLanguage();
  const t = UI_TRANSLATIONS[language].hero;

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b-2 border-[#393044] bg-[#FFF0D9] pt-8 sm:pt-12"
    >
      {/* Nubes ambientales en la zona superior (cámara estable) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 right-8 hidden opacity-90 sm:block"
      >
        <svg viewBox="0 0 120 44" className="animate-cloud-drift-far h-11 w-28" shapeRendering="crispEdges">
          <rect x="20" y="16" width="64" height="16" fill="#FFF8EC" />
          <rect x="32" y="8" width="36" height="8" fill="#FFF8EC" />
          <rect x="12" y="24" width="84" height="10" fill="#BFA8F3" opacity="0.35" />
        </svg>
      </div>

      {/* Presentación personal integrada en el escenario */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <div className="animate-fade-in-up max-w-3xl">
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <span className="rounded-md border-2 border-[#393044] bg-[#FFBD9C] px-2.5 py-1 font-[family-name:var(--font-pixel)] text-[10px] font-bold uppercase tracking-wider text-[#393044] shadow-[2px_2px_0_#393044]">
              {t.eyebrow}
            </span>
            <span className="inline-flex items-center gap-2 rounded-md border-2 border-[#393044] bg-[#BDEBD8] px-2.5 py-1 text-xs font-semibold text-[#393044]">
              <span className="h-2 w-2 rounded-xs bg-[#393044]" aria-hidden="true" />
              {t.availability}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="text-4xl font-bold tracking-tight text-[#393044] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
          >
            {t.greeting}
            <span className="mt-2 block text-2xl font-bold text-[#393044] sm:text-3xl lg:text-[2rem]">
              {t.roleHeadline}{' '}
              <span className="box-decoration-clone rounded-sm bg-[#BFA8F3]/60 px-1.5 py-0.5 text-[#393044]">
                {t.roleHighlight}.
              </span>
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5C506B] sm:text-lg">
            {t.summary}
          </p>
        </div>
      </div>

      {/* Escenario 2D multicapa con la Casa de My World integrada en la pradera */}
      <div aria-hidden="true" className="relative mt-8 h-36 w-full overflow-hidden sm:mt-10 sm:h-48 lg:h-56">
        {/* Capa 1: Cielo, sol y cordillera lavanda */}
        <svg
          viewBox="0 0 1200 220"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 h-full w-full"
          shapeRendering="crispEdges"
        >
          <rect x="976" y="18" width="46" height="46" fill="#FFBD9C" opacity="0.45" />
          <rect x="985" y="27" width="28" height="28" fill="#FFD477" stroke="#393044" strokeWidth="2" />

          <g className="animate-cloud-drift-far">
            <rect x="86" y="28" width="66" height="12" fill="#FFF8EC" />
            <rect x="102" y="18" width="34" height="10" fill="#FFF8EC" />
            <rect x="520" y="22" width="80" height="12" fill="#FFF8EC" />
            <rect x="542" y="12" width="38" height="10" fill="#FFF8EC" />
          </g>

          <polygon points="-20,188 120,84 260,188" fill="#BFA8F3" stroke="#393044" strokeWidth="3" />
          <polygon points="190,188 350,48 510,188" fill="#BFA8F3" stroke="#393044" strokeWidth="3" />
          <polygon points="326,68 350,48 374,68 360,74 350,65 340,74" fill="#FFF8EC" />
          <polygon points="710,188 865,58 1020,188" fill="#BFA8F3" stroke="#393044" strokeWidth="3" />
          <polygon points="844,76 865,58 886,76 874,81 865,73 856,81" fill="#FFF8EC" />
        </svg>

        {/* Capa 2: Colinas melocotón, plataformas y nubes cercanas */}
        <svg
          viewBox="0 0 1200 220"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 h-full w-full"
          shapeRendering="crispEdges"
        >
          <g className="animate-cloud-drift-near">
            <rect x="810" y="42" width="64" height="12" fill="#FFF8EC" />
            <rect x="826" y="34" width="32" height="8" fill="#FFF8EC" />
          </g>

          <polygon points="360,188 495,104 630,188" fill="#FFBD9C" stroke="#393044" strokeWidth="3" />
          <polygon points="940,188 1090,94 1240,188" fill="#FFBD9C" stroke="#393044" strokeWidth="3" />

          <g className="animate-platform-bob">
            <rect x="570" y="76" width="96" height="16" fill="#FFBD9C" stroke="#393044" strokeWidth="3" />
            <rect x="570" y="76" width="96" height="5" fill="#BDEBD8" />
            <rect x="612" y="60" width="12" height="12" fill="#FFD477" stroke="#393044" strokeWidth="2" />
          </g>

          <g className="animate-platform-bob-alt">
            <rect x="706" y="54" width="80" height="16" fill="#F28F83" stroke="#393044" strokeWidth="3" />
            <rect x="706" y="54" width="80" height="5" fill="#FFF8EC" />
          </g>

          <g className="animate-mote-float">
            <rect x="275" y="106" width="5" height="5" fill="#FFD477" />
            <rect x="668" y="44" width="4" height="4" fill="#FFF8EC" />
            <rect x="912" y="92" width="5" height="5" fill="#BDEBD8" />
          </g>
        </svg>

        {/* Capa 3: Primer plano con Casa (My World), árboles y sendero */}
        <svg
          viewBox="0 0 1200 220"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 h-full w-full"
          shapeRendering="crispEdges"
        >
          {/* Casa pixel art anclada en el terreno */}
          <g>
            <polygon points="210,122 152,158 268,158" fill="#F28F83" stroke="#393044" strokeWidth="3" />
            <rect x="168" y="158" width="84" height="30" fill="#FFF8EC" stroke="#393044" strokeWidth="3" />
            <rect x="200" y="166" width="18" height="22" fill="#FFBD9C" stroke="#393044" strokeWidth="2" />
            <rect x="178" y="165" width="12" height="10" fill="#BDEBD8" stroke="#393044" strokeWidth="2" />
            <rect x="228" y="165" width="12" height="10" fill="#BDEBD8" stroke="#393044" strokeWidth="2" />
            <rect x="240" y="128" width="10" height="16" fill="#393044" />
          </g>

          {/* Árboles con balanceo natural */}
          <g className="animate-tree-sway">
            <rect x="98" y="156" width="12" height="30" fill="#393044" />
            <rect x="80" y="128" width="48" height="30" fill="#BDEBD8" stroke="#393044" strokeWidth="3" />
            <rect x="90" y="112" width="28" height="18" fill="#BDEBD8" stroke="#393044" strokeWidth="3" />
          </g>

          <g className="animate-tree-sway" style={{ animationDelay: '1.3s' }}>
            <rect x="466" y="160" width="10" height="26" fill="#393044" />
            <rect x="452" y="138" width="38" height="24" fill="#F28F83" stroke="#393044" strokeWidth="3" />
          </g>

          <g className="animate-tree-sway" style={{ animationDelay: '0.7s' }}>
            <rect x="1044" y="154" width="12" height="32" fill="#393044" />
            <rect x="1026" y="126" width="48" height="30" fill="#BDEBD8" stroke="#393044" strokeWidth="3" />
            <rect x="1036" y="110" width="28" height="18" fill="#BDEBD8" stroke="#393044" strokeWidth="3" />
          </g>

          {/* Terreno frontal */}
          <rect x="-20" y="186" width="1240" height="10" fill="#BDEBD8" />
          <rect x="-20" y="196" width="1240" height="26" fill="#FFBD9C" />
          <line x1="-20" y1="186" x2="1220" y2="186" stroke="#393044" strokeWidth="3" />
          <line x1="-20" y1="196" x2="1220" y2="196" stroke="#393044" strokeWidth="2" />
        </svg>
      </div>
    </section>
  );
}
