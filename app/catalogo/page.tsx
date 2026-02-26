'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo, Suspense } from 'react';
import { useI18n } from '@/lib/i18n';
import { getSpecies } from '@/lib/species';
import { BIOMES } from '@/lib/constants';
import { SpeciesCard } from '@/components/species/SpeciesCard';
import type { BiomeId, SpeciesCategory, ConservationStatus } from '@/types';

function CatalogContent() {
  const searchParams = useSearchParams();
  const { t, locale } = useI18n();

  const filters = useMemo(() => {
    const bioma = searchParams.get('bioma') as BiomeId | null;
    const categoria = searchParams.get('categoria') as SpeciesCategory | null;
    const status = searchParams.get('status') as ConservationStatus | null;
    const q = searchParams.get('q');
    return {
      biome: bioma ?? undefined,
      category: categoria ?? undefined,
      conservationStatus: status ?? undefined,
      query: q ?? undefined,
    };
  }, [searchParams]);

  const species = useMemo(() => getSpecies(filters), [filters]);
  const isPt = locale === 'pt-BR';

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
        {t('catalog.title')}
      </h1>

      <aside
        className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50"
        aria-label={t('catalog.filter.byBiome')}
      >
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            {t('catalog.filter.byBiome')}:
          </span>
          {BIOMES.map((biome) => (
            <a
              key={biome.id}
              href={`/catalogo?bioma=${biome.id}`}
              className={`rounded-full px-3 py-1 text-sm font-medium transition focus-ring ${
                filters.biome === biome.id
                  ? 'ring-2 ring-offset-2'
                  : 'opacity-80 hover:opacity-100'
              }`}
              style={{
                backgroundColor: `${biome.color}30`,
                color: biome.color,
                ...(filters.biome === biome.id
                  ? { ringColor: biome.color }
                  : {}),
              }}
            >
              {isPt ? biome.namePt : biome.nameEn}
            </a>
          ))}
          <a
            href="/catalogo"
            className="text-sm text-slate-500 underline hover:text-slate-700 dark:hover:text-slate-400"
          >
            {isPt ? 'Limpar' : 'Clear'}
          </a>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href="/catalogo?categoria=fauna"
            className={`rounded-lg px-3 py-1.5 text-sm font-medium focus-ring ${
              filters.category === 'fauna'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200 text-slate-700 dark:bg-slate-600 dark:text-slate-200'
            }`}
          >
            {t('catalog.fauna')}
          </a>
          <a
            href="/catalogo?categoria=flora"
            className={`rounded-lg px-3 py-1.5 text-sm font-medium focus-ring ${
              filters.category === 'flora'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200 text-slate-700 dark:bg-slate-600 dark:text-slate-200'
            }`}
          >
            {t('catalog.flora')}
          </a>
        </div>

        <form className="mt-4" role="search" action="/catalogo" method="get">
          {filters.biome && (
            <input type="hidden" name="bioma" value={filters.biome} />
          )}
          {filters.category && (
            <input type="hidden" name="categoria" value={filters.category} />
          )}
          {filters.conservationStatus && (
            <input type="hidden" name="status" value={filters.conservationStatus} />
          )}
          <label htmlFor="catalog-search" className="sr-only">
            {t('catalog.search')}
          </label>
          <input
            id="catalog-search"
            type="search"
            name="q"
            defaultValue={filters.query}
            placeholder={t('catalog.search')}
            className="w-full max-w-md rounded-lg border border-slate-300 bg-white px-4 py-2 focus-ring dark:border-slate-600 dark:bg-slate-800 dark:text-white"
          />
          <button
            type="submit"
            className="mt-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 focus-ring"
          >
            {isPt ? 'Buscar' : 'Search'}
          </button>
        </form>
      </aside>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {species.length === 0 ? (
          <p className="col-span-full text-center text-slate-500 dark:text-slate-400">
            {isPt ? 'Nenhuma espécie encontrada.' : 'No species found.'}
          </p>
        ) : (
          species.map((s) => <SpeciesCard key={s.id} species={s} />)
        )}
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="text-center text-slate-500">
          Carregando catálogo…
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
