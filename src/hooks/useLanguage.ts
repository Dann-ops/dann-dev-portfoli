import { useContext } from 'react';
import { LanguageContext } from '../context/languageContextValue';

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage debe utilizarse dentro de un LanguageProvider');
  }
  return context;
}
