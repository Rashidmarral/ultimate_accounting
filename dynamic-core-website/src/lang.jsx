import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const LangContext = createContext({ lang: 'en', t: (o) => o?.en, toggle: () => {} });

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => new URLSearchParams(location.search).get('lang') || localStorage.getItem('dc-lang') || 'en');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('dc-lang', lang);
  }, [lang]);

  // t({en, ar}) -> string in the current language
  const t = useCallback((o) => (o ? o[lang] ?? o.en : ''), [lang]);
  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'ar' : 'en')), []);

  return <LangContext.Provider value={{ lang, t, toggle, isAr: lang === 'ar' }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
