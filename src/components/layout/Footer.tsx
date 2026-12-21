import { Mail, Terminal } from 'lucide-react';
import { CONTACT_CONFIG } from '../../data/portfolio';
import { LOCALIZED_SECTION_LINKS, UI_TRANSLATIONS } from '../../data/translations';
import { useLanguage } from '../../hooks/useLanguage';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { language } = useLanguage();
  const t = UI_TRANSLATIONS[language];
  const mailtoHref = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(t.contact.emailSubject)}`;

  return (
    <footer className="border-t-2 border-[#393044] bg-[#393044] text-[#FFF0D9]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Marca */}
          <a
            href="#inicio"
            className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-bold tracking-tight text-[#FFF0D9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BDEBD8]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-[#FFF0D9]/30 bg-[#BFA8F3] text-[#393044]">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-mono">
              dann<span className="text-[#BDEBD8]">.dev</span>
            </span>
          </a>

          {/* Navegación localizada */}
          <nav aria-label={t.footer.navAriaLabel} className="flex flex-wrap gap-x-5 gap-y-2">
            {LOCALIZED_SECTION_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center text-xs font-medium text-[#FFF0D9]/85 transition-colors hover:text-[#BDEBD8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BDEBD8]"
              >
                {link.label[language]}
              </a>
            ))}
          </nav>

          {/* Enlaces externos y correo */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={mailtoHref}
              aria-label={`${t.contact.emailCta}: ${CONTACT_CONFIG.email}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border-2 border-[#FFF0D9]/30 bg-[#FFF0D9]/10 px-3 py-1.5 text-xs font-semibold text-[#FFF0D9] transition-colors hover:border-[#BDEBD8] hover:bg-[#BDEBD8] hover:text-[#393044] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BDEBD8]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{language === 'es' ? 'Correo' : 'Email'}</span>
            </a>

            {CONTACT_CONFIG.socials.map((social) =>
              social.url ? (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center rounded-md border-2 border-[#FFF0D9]/30 bg-[#FFF0D9]/10 px-3 py-1.5 text-xs font-semibold text-[#FFF0D9] transition-colors hover:border-[#BFA8F3] hover:bg-[#BFA8F3] hover:text-[#393044] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BDEBD8]"
                >
                  {social.label}
                </a>
              ) : null,
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#FFF0D9]/15 pt-6 text-xs text-[#FFF0D9]/75 sm:flex-row">
          <p>
            © {CURRENT_YEAR} <span className="font-semibold text-[#FFF0D9]">Dann</span>.{' '}
            {t.footer.rightsText}
          </p>
          <p className="font-mono text-[#FFBD9C]">{t.footer.stackText}</p>
        </div>
      </div>
    </footer>
  );
}
