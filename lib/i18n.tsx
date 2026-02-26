'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Locale } from '@/types';

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const translations: Record<Locale, Record<string, string>> = {
  'pt-BR': {
    'nav.home': 'Início',
    'nav.map': 'Mapa',
    'nav.catalog': 'Catálogo',
    'nav.quiz': 'Quiz',
    'nav.language': 'Idioma',
    'lang.pt': 'Português',
    'lang.en': 'English',
    'home.title': 'BioExplorer Brasil',
    'home.subtitle': 'Plataforma Interativa de Biodiversidade',
    'home.cta.map': 'Explorar mapa',
    'home.cta.catalog': 'Ver catálogo',
    'catalog.title': 'Catálogo de espécies',
    'catalog.fauna': 'Fauna',
    'catalog.flora': 'Flora',
    'catalog.filter.byBiome': 'Por bioma',
    'catalog.filter.byStatus': 'Por status',
    'catalog.search': 'Buscar por nome...',
    'species.conservation': 'Conservação',
    'species.habitat': 'Habitat',
    'species.description': 'Descrição',
    'species.funFacts': 'Curiosidades',
    'species.related': 'Espécies relacionadas',
    'species.distribution': 'Distribuição',
    'quiz.comingSoon': 'Quiz em breve!',
  },
  en: {
    'nav.home': 'Home',
    'nav.map': 'Map',
    'nav.catalog': 'Catalog',
    'nav.quiz': 'Quiz',
    'nav.language': 'Language',
    'lang.pt': 'Português',
    'lang.en': 'English',
    'home.title': 'BioExplorer Brazil',
    'home.subtitle': 'Interactive Biodiversity Platform',
    'home.cta.map': 'Explore map',
    'home.cta.catalog': 'View catalog',
    'catalog.title': 'Species catalog',
    'catalog.fauna': 'Fauna',
    'catalog.flora': 'Flora',
    'catalog.filter.byBiome': 'By biome',
    'catalog.filter.byStatus': 'By status',
    'catalog.search': 'Search by name...',
    'species.conservation': 'Conservation',
    'species.habitat': 'Habitat',
    'species.description': 'Description',
    'species.funFacts': 'Fun facts',
    'species.related': 'Related species',
    'species.distribution': 'Distribution',
    'quiz.comingSoon': 'Quiz coming soon!',
  },
};

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('pt-BR');

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    if (typeof window !== 'undefined') {
      window.document.documentElement.lang = newLocale === 'pt-BR' ? 'pt-BR' : 'en';
    }
  }, []);

  const t = useCallback(
    (key: string) => translations[locale][key] ?? key,
    [locale]
  );

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
