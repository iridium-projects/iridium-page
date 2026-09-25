import { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'en' | 'de';

type Copy = {
  nav: { label: string; href: string }[];
  getStarted: string;
  why: string;
  heroTitle: string;
  heroBody: string;
  whyTitle: string;
  reasons: { title: string; body: string }[];
  maintainers: string;
  startLead: string;
  copied: string;
  copy: string;
};

const copy: Record<Lang, Copy> = {
  en: {
    nav: [
      { label: 'Why', href: '#why' },
      { label: 'Get started', href: '#start' },
      { label: 'Maintainers', href: '#maintainers' },
    ],
    getStarted: 'Get started',
    why: 'Why Iridium',
    heroTitle: 'Hardwired Java. Zero Guesswork. Instant Startup',
    heroBody:
      'Iridium is a cloud-first platform for engineers and AI. Write microservices fast. We do at compile time what Spring does at runtime.',
    whyTitle: 'Why Iridium',
    reasons: [
      {
        title: 'Compile time, not startup',
        body: 'Routes, injection, and validation are generated. Nothing is guessed when the process boots.',
      },
      {
        title: 'Zero reflection',
        body: 'Hardwired Java. The graph you wrote is the graph that runs.',
      },
      {
        title: 'Spring-shaped HTTP',
        body: 'Controllers, path variables, query params, and request bodies — without the container.',
      },
      {
        title: 'Instant startup',
        body: 'A small default stack. Undertow and Jsonb, swapped if you need something else.',
      },
    ],
    maintainers: 'Maintainers',
    startLead: 'Bootstrap the app, add a controller, then ./gradlew run',
    copied: 'Copied',
    copy: 'Copy',
  },
  de: {
    nav: [
      { label: 'Warum', href: '#why' },
      { label: 'Loslegen', href: '#start' },
      { label: 'Maintainer', href: '#maintainers' },
    ],
    getStarted: 'Loslegen',
    why: 'Warum Iridium',
    heroTitle: 'Fest verdrahtetes Java. Kein Raten. Sofortiger Start',
    heroBody:
      'Iridium ist eine Cloud-first-Plattform für Engineers und AI. Microservices schnell schreiben. Was Spring zur Laufzeit macht, erledigen wir zur Compile-Zeit.',
    whyTitle: 'Warum Iridium',
    reasons: [
      {
        title: 'Compile-Zeit, nicht Startup',
        body: 'Routen, Injection und Validation werden generiert. Beim Booten wird nichts geraten.',
      },
      {
        title: 'Keine Reflection',
        body: 'Fest verdrahtetes Java. Der Graph, den du geschrieben hast, ist der Graph, der läuft.',
      },
      {
        title: 'HTTP wie bei Spring',
        body: 'Controller, Path-Variablen, Query-Parameter und Request-Bodies — ohne den Container.',
      },
      {
        title: 'Sofortiger Start',
        body: 'Ein kleiner Default-Stack. Undertow und Jsonb, austauschbar wenn du etwas anderes brauchst.',
      },
    ],
    maintainers: 'Maintainer',
    startLead: 'App bootstrappen, einen Controller hinzufügen, dann ./gradlew run',
    copied: 'Kopiert',
    copy: 'Kopieren',
  },
};

const STORAGE_KEY = 'iridium-lang';

function initialLang(): Lang {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'en' || stored === 'de') return stored;
  return navigator.language.toLowerCase().startsWith('de') ? 'de' : 'en';
}

const I18nContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void; t: Copy } | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = (next: Lang) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    setLangState(next);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return <I18nContext.Provider value={{ lang, setLang, t: copy[lang] }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
