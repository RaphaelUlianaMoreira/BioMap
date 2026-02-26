'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n';

export default function HomePage() {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-4xl py-12 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white md:text-5xl">
        {t('home.title')}
      </h1>
      <p className="mt-4 text-xl text-slate-600 dark:text-slate-300">
        {t('home.subtitle')}
      </p>

      <div className="mt-12 flex flex-wrap justify-center gap-4">
        <Link
          href="/mapa"
          className="focus-ring inline-flex items-center rounded-lg bg-emerald-600 px-6 py-3 font-medium text-white shadow-lg transition hover:bg-emerald-700"
        >
          {t('home.cta.map')}
        </Link>
        <Link
          href="/catalogo"
          className="focus-ring inline-flex items-center rounded-lg border-2 border-emerald-600 bg-transparent px-6 py-3 font-medium text-emerald-600 transition hover:bg-emerald-50 dark:border-emerald-500 dark:text-emerald-400 dark:hover:bg-emerald-900/20"
        >
          {t('home.cta.catalog')}
        </Link>
      </div>

      <section className="mt-16 text-left" aria-labelledby="biomes-heading">
        <h2 id="biomes-heading" className="text-2xl font-semibold text-slate-800 dark:text-slate-200">
          Seis biomas brasileiros
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Amazônia, Cerrado, Mata Atlântica, Caatinga, Pantanal e Pampa — explore no mapa e no catálogo.
        </p>
      </section>
    </div>
  );
}
