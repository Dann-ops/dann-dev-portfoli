import { Mail, Terminal } from 'lucide-react';
import { CONTACT_CONFIG, SECTION_LINKS } from '../../data/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-purple-500/15 bg-[#06040b]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Marca */}
          <a
            href="#inicio"
            className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-500/30 bg-purple-500/10 text-purple-300">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              Dann<span className="text-purple-400">.dev</span>
            </span>
          </a>

          {/* Navegación a secciones */}
          <nav aria-label="Navegación del pie de página" className="flex flex-wrap gap-x-6 gap-y-2">
            {SECTION_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-slate-400 transition-colors hover:text-purple-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Enlaces sociales configurables */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              aria-label="Enviar correo"
              className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/20 bg-purple-500/5 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-purple-400/45 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
            >
              <Mail className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
              <span>Correo</span>
            </a>

            {CONTACT_CONFIG.socials.map((social) =>
              social.url ? (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-lg border border-purple-500/20 bg-purple-500/5 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-purple-400/45 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                >
                  {social.label}
                </a>
              ) : (
                <span
                  key={social.id}
                  title={social.placeholder}
                  className="inline-flex items-center rounded-lg border border-dashed border-purple-500/20 px-3 py-1.5 text-xs text-slate-500"
                >
                  {social.label} (pendiente)
                </span>
              ),
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-purple-500/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {CURRENT_YEAR} <span className="font-medium text-slate-300">Dann</span>. Portafolio de
            Desarrollo de Software.
          </p>
          <p className="font-mono text-purple-300/70">React · TypeScript · Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
