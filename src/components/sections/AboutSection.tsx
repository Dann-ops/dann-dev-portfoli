import { UI_TRANSLATIONS } from '../../data/translations';
import { useLanguage } from '../../hooks/useLanguage';

export function AboutSection() {
  const { language } = useLanguage();
  const t = UI_TRANSLATIONS[language].about;

  return (
    <section
      id="sobre-mi"
      aria-labelledby="about-heading"
      className="bg-[#FFF0D9] py-8 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Cabecera de escena: Campamento / Character Sheet */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b-2 border-[#393044]/20 pb-5 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded border-2 border-[#393044] bg-[#FFBD9C] px-2.5 py-0.5 font-[family-name:var(--font-pixel)] text-[10px] font-bold uppercase tracking-wider text-[#393044] shadow-[2px_2px_0_#393044]">
              {t.eyebrow}
            </span>
            <h1
              id="about-heading"
              className="mt-2.5 text-2xl font-bold tracking-tight text-[#393044] sm:text-3xl"
            >
              {t.heading}
            </h1>
          </div>

          <p className="font-mono text-xs font-medium text-[#5C506B]">{t.roleClass}</p>
        </div>

        {/* Ficha de personaje RPG asimétrica */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Columna izquierda: Dossier del personaje */}
          <aside className="pixel-card overflow-hidden rounded-lg bg-[#FFF8EC] lg:col-span-5">
            {/* Escena mini de campamento pixel art integrada */}
            <div className="relative flex items-center justify-between border-b-2 border-[#393044] bg-[#FFBD9C] p-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border-2 border-[#393044] bg-[#FFF8EC] shadow-[2px_2px_0_#393044]">
                  <svg viewBox="0 0 16 16" className="h-9 w-9" shapeRendering="crispEdges" aria-hidden="true">
                    <rect x="7" y="1" width="2" height="2" fill="#393044" />
                    <rect x="5" y="3" width="6" height="2" fill="#BFA8F3" />
                    <rect x="3" y="5" width="10" height="6" fill="#393044" />
                    <rect x="5" y="6" width="6" height="4" fill="#BDEBD8" />
                    <rect x="7" y="7" width="2" height="2" fill="#393044" />
                    <rect x="5" y="11" width="6" height="2" fill="#F28F83" />
                    <rect x="7" y="13" width="2" height="2" fill="#393044" />
                  </svg>
                </div>
                <div>
                  <p className="font-[family-name:var(--font-pixel)] text-[10px] uppercase text-[#393044]">
                    DANN.DEV
                  </p>
                  <p className="mt-1 text-sm font-bold leading-snug text-[#393044]">
                    {t.roleClass}
                  </p>
                </div>
              </div>

              {/* Fogata pixel art de campamento */}
              <svg
                viewBox="0 0 24 24"
                className="h-10 w-10 shrink-0"
                shapeRendering="crispEdges"
                aria-hidden="true"
              >
                <rect x="6" y="18" width="12" height="3" fill="#393044" />
                <rect x="8" y="11" width="8" height="7" fill="#F28F83" className="animate-mote-float" />
                <rect x="10" y="13" width="4" height="5" fill="#FFD477" />
                <rect x="11" y="7" width="2" height="2" fill="#FFF8EC" className="animate-mote-float" />
              </svg>
            </div>

            {/* Atributos honestos sin barras ni niveles ficticios */}
            <dl className="divide-y-2 divide-[#393044]/15 p-5">
              {t.highlights.map((item, idx) => (
                <div key={item.title} className={idx === 0 ? 'pb-4' : 'py-4 last:pb-0'}>
                  <dt className="font-[family-name:var(--font-pixel)] text-[10px] uppercase tracking-wider text-[#5C506B]">
                    {item.title}
                  </dt>
                  <dd className="mt-1 text-sm font-medium leading-snug text-[#393044]">
                    {item.description}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>

          {/* Columna derecha: Descripción personal */}
          <div className="lg:col-span-7">
            <div className="space-y-5">
              <p className="border-l-4 border-[#FFBD9C] pl-4 text-lg font-semibold leading-relaxed text-[#393044] sm:text-xl">
                {t.bioParagraphs[0]}
              </p>

              {t.bioParagraphs.slice(1).map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-[#5C506B]">
                  {paragraph}
                </p>
              ))}

              <ul
                aria-label={t.heading}
                className="flex flex-wrap gap-2.5 border-t-2 border-[#393044]/15 pt-5"
              >
                {t.tags.map((tag, idx) => {
                  const tagColors = ['bg-[#BDEBD8]', 'bg-[#BFA8F3]', 'bg-[#FFBD9C]'];
                  return (
                    <li
                      key={tag}
                      className={`rounded-md border-2 border-[#393044] ${tagColors[idx % tagColors.length]} px-3 py-1 font-[family-name:var(--font-pixel)] text-[10px] font-bold text-[#393044] shadow-[2px_2px_0_#393044]`}
                    >
                      {tag}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
