import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  FolderGit2,
  Mail,
  MessageSquare,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { CONTACT_CONFIG } from '../../data/portfolio';
import type { SocialLinkItem } from '../../types/portfolio';

const SOCIAL_ICONS: Record<SocialLinkItem['id'], ReactNode> = {
  github: <FolderGit2 className="h-4 w-4 text-purple-300" aria-hidden="true" />,
  linkedin: <Briefcase className="h-4 w-4 text-fuchsia-300" aria-hidden="true" />,
};

const MAILTO_HREF = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(CONTACT_CONFIG.emailSubject)}`;

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contacto"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-purple-500/10 bg-[#07050d] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute -bottom-24 left-1/2 h-80 w-[38rem] -translate-x-1/2 rounded-full bg-purple-600/20 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-purple-500/20 bg-[#0e0a1a]/85 p-8 shadow-2xl shadow-purple-950/40 backdrop-blur-md sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-purple-500/15 via-transparent to-fuchsia-500/10"
          />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Presentación */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 font-mono text-xs text-purple-200">
                <MessageSquare className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
                <span>Contacto</span>
              </div>

              <h2
                id="contact-heading"
                className="text-2xl font-bold tracking-tight text-white sm:text-4xl"
              >
                ¿Conversamos sobre un proyecto?
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Si tienes una idea, un proyecto de aprendizaje o una oportunidad de colaboración en
                desarrollo web, Python, APIs, IA o automatización, estaré encantado de conversar.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={MAILTO_HREF}
                  aria-label={`Enviar correo a ${CONTACT_CONFIG.email}`}
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-purple-600 bg-[length:200%_auto] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 transition-all duration-300 hover:-translate-y-0.5 hover:bg-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Enviar correo</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Copiar correo ${CONTACT_CONFIG.email}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-purple-500/20 bg-purple-500/5 px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-purple-400/45 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                >
                  <span>{CONTACT_CONFIG.email}</span>
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
                  )}
                  <span className="sr-only" aria-live="polite">
                    {copied ? 'Correo copiado al portapapeles' : ''}
                  </span>
                </button>
              </div>
            </div>

            {/* Enlaces sociales configurables */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-purple-500/15 bg-[#090612]/80 p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-purple-400">
                  Redes y perfiles
                </p>

                <ul className="mt-4 space-y-3">
                  {CONTACT_CONFIG.socials.map((social) =>
                    social.url ? (
                      <li key={social.id}>
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group flex items-center justify-between rounded-xl border border-purple-500/20 bg-purple-500/5 px-4 py-3 text-sm font-medium text-slate-200 transition-all hover:border-purple-400/50 hover:bg-purple-500/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                        >
                          <span className="flex items-center gap-3">
                            {SOCIAL_ICONS[social.id]}
                            <span>{social.label}</span>
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 text-purple-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ) : (
                      <li
                        key={social.id}
                        aria-label={`${social.label}: ${social.placeholder}`}
                        className="flex items-center justify-between rounded-xl border border-dashed border-purple-500/25 bg-purple-500/5 px-4 py-3 text-sm text-slate-400"
                      >
                        <span className="flex items-center gap-3">
                          {SOCIAL_ICONS[social.id]}
                          <span className="font-medium text-slate-300">{social.label}</span>
                        </span>
                        <span className="rounded-md bg-purple-500/10 px-2 py-0.5 font-mono text-[11px] text-purple-300">
                          Por configurar
                        </span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
