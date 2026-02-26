'use client';

import { useI18n } from '@/lib/i18n';
import { BIOMES } from '@/lib/constants';
import Link from 'next/link';

export default function MapPage() {
  const { locale } = useI18n();
  const isPt = locale === 'pt-BR';

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
        {isPt ? 'Mapa dos biomas' : 'Biome map'}
      </h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">
        {isPt
          ? 'Clique em um bioma para explorar as espécies.'
          : 'Click on a biome to explore species.'}
      </p>

      <div
        className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/50"
        role="img"
        aria-label={isPt ? 'Mapa simplificado dos biomas do Brasil' : 'Simplified map of Brazilian biomes'}
      >
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {BIOMES.map((biome) => (
            <Link
              key={biome.id}
              href={`/catalogo?bioma=${biome.id}`}
              className="focus-ring flex flex-col rounded-xl border-2 p-4 transition hover:shadow-lg"
              style={{
                borderColor: biome.color,
                backgroundColor: `${biome.color}15`,
              }}
            >
              <span
                className="mb-2 block h-2 w-full rounded-full"
                style={{ backgroundColor: biome.color }}
              />
              <span className="font-semibold text-slate-900 dark:text-white">
                {isPt ? biome.namePt : biome.nameEn}
              </span>
              <span className="text-sm text-slate-600 dark:text-slate-400">
                {isPt ? biome.descriptionPt : biome.descriptionEn}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
