import { useCallback, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Language } from '../types/portfolio';
import { LanguageContext } from './languageContextValue';

const STORAGE_KEY = 'dann_portfolio_lang';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'es';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    return 'es';
  }
  return 'es';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === 'es'
        ? 'Dann.dev — Portafolio de Desarrollo de Software'
        : 'Dann.dev — Software Development Portfolio';
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignora restricciones de almacenamiento en navegación privada
    }
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === 'es' ? 'en' : 'es'));
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
