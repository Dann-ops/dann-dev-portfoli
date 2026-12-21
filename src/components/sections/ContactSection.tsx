import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { CONTACT_CONFIG } from '../../data/portfolio';
import { UI_TRANSLATIONS } from '../../data/translations';
import { useLanguage } from '../../hooks/useLanguage';

export function ContactSection() {
  const { language } = useLanguage();
  const t = UI_TRANSLATIONS[language].contact;
  const [copied, setCopied] = useState(false);

  const mailtoHref = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(t.emailSubject)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contacto"
      aria-labelledby="contact-heading"
      className="bg-[#FFF0D9] py-8 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pixel-card overflow-hidden rounded-xl bg-[#BDEBD8] p-6 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Columna izquierda: Mensaje de cierre */}
            <div className="lg:col-span-4">
              <span className="inline-block rounded border-2 border-[#393044] bg-[#F28F83] px-2.5 py-0.5 font-[family-name:var(--font-pixel)] text-[10px] font-bold uppercase tracking-wider text-[#393044] shadow-[2px_2px_0_#393044]">
                {t.eyebrow}
              </span>

              <h1
                id="contact-heading"
                className="mt-4 text-3xl font-bold tracking-tight text-[#393044] sm:text-4xl"
              >
                {t.heading}
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-[#393044]/85 sm:text-base">
                {t.description}
              </p>
            </div>

            {/* Columna central: Portal 2D como elemento protagonista */}
            <div className="flex flex-col items-center justify-center lg:col-span-4">
              <div className="relative flex items-center justify-center rounded-xl border-2 border-[#393044] bg-[#FFF8EC] p-4 shadow-[4px_4px_0_#393044]">
                <svg
                  viewBox="0 0 120 120"
                  className="h-44 w-44 sm:h-52 sm:w-52"
                  shapeRendering="crispEdges"
                  aria-hidden="true"
                >
                  {/* Cielo de fondo dentro del marco */}
                  <rect x="4" y="4" width="112" height="92" fill="#FFF0D9" />

                  {/* Partículas flotantes alrededor del portal */}
                  <g className="animate-mote-float">
                    <rect x="16" y="26" width="5" height="5" fill="#FFD477" />
                    <rect x="98" y="22" width="5" height="5" fill="#BFA8F3" />
                    <rect x="20" y="68" width="4" height="4" fill="#F28F83" />
                    <rect x="96" y="64" width="4" height="4" fill="#FFD477" />
                  </g>

                  {/* Arco de piedra lavanda del Portal */}
                  <rect x="28" y="16" width="64" height="76" fill="#BFA8F3" stroke="#393044" strokeWidth="3" />
                  <rect x="34" y="10" width="52" height="8" fill="#BFA8F3" stroke="#393044" strokeWidth="3" />

                  {/* Runas pixel en pilares */}
                  <rect x="32" y="30" width="4" height="4" fill="#BDEBD8" />
                  <rect x="32" y="46" width="4" height="4" fill="#FFBD9C" />
                  <rect x="32" y="62" width="4" height="4" fill="#BDEBD8" />
                  <rect x="84" y="30" width="4" height="4" fill="#BDEBD8" />
                  <rect x="84" y="46" width="4" height="4" fill="#FFBD9C" />
                  <rect x="84" y="62" width="4" height="4" fill="#BDEBD8" />

                  {/* Interior oscuro y núcleo energético Gold */}
                  <rect x="40" y="24" width="40" height="68" fill="#393044" />
                  <rect
                    x="46"
                    y="30"
                    width="28"
                    height="58"
                    fill="#FFD477"
                    className="animate-pulse-glow"
                  />
                  <rect x="53" y="38" width="14" height="44" fill="#FFF8EC" />
                  <rect x="57" y="46" width="6" height="28" fill="#BDEBD8" />

                  {/* Escalones y base del Portal */}
                  <rect x="18" y="92" width="84" height="10" fill="#FFBD9C" stroke="#393044" strokeWidth="3" />
                  <rect x="8" y="102" width="104" height="12" fill="#BDEBD8" stroke="#393044" strokeWidth="3" />
                </svg>
              </div>
            </div>

            {/* Columna derecha: Rutas de contacto accesibles */}
            <div className="lg:col-span-4">
              <div className="rounded-lg border-2 border-[#393044] bg-[#FFF8EC] p-5 shadow-[3px_3px_0_#393044]">
                <p className="font-[family-name:var(--font-pixel)] text-[10px] uppercase tracking-wider text-[#5C506B]">
                  {t.socialsHeading}
                </p>

                <div className="mt-4 space-y-3">
                  <a
                    href={mailtoHref}
                    aria-label={`${t.emailCta}: ${CONTACT_CONFIG.email}`}
                    className="pixel-btn flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#393044] px-4 py-2.5 text-sm font-semibold text-[#FFF0D9] hover:bg-[#4c405a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044]"
                  >
                    <Mail className="h-4 w-4 text-[#FFBD9C]" aria-hidden="true" />
                    <span>{t.emailCta}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={`${t.copyEmailAria}: ${CONTACT_CONFIG.email}`}
                    className="pixel-btn flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-md bg-[#FFF0D9] px-3.5 py-2 font-mono text-xs font-semibold text-[#393044] hover:bg-[#FFBD9C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044]"
                  >
                    <span className="truncate">{CONTACT_CONFIG.email}</span>
                    {copied ? (
                      <Check className="h-4 w-4 shrink-0 text-[#393044]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 shrink-0 text-[#5C506B]" aria-hidden="true" />
                    )}
                  </button>

                  {copied && (
                    <p
                      role="status"
                      aria-live="polite"
                      className="rounded border-2 border-[#393044] bg-[#FFD477] px-2.5 py-1 text-center font-[family-name:var(--font-pixel)] text-[10px] font-bold text-[#393044]"
                    >
                      {t.copiedFeedback}
                    </p>
                  )}

                  <ul className="space-y-2 border-t-2 border-[#393044]/15 pt-3">
                    {CONTACT_CONFIG.socials.map((social) =>
                      social.url ? (
                        <li key={social.id}>
                          <a
                            href={social.url}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex min-h-[44px] items-center justify-between rounded-md border-2 border-[#393044] bg-[#FFF0D9] px-4 py-2 text-sm font-semibold text-[#393044] transition-colors hover:bg-[#BFA8F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393044]"
                          >
                            <span>{social.label}</span>
                            <ArrowUpRight
                              className="h-4 w-4 text-[#393044] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </a>
                        </li>
                      ) : null,
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
