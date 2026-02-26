'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getSpeciesById, getRelatedSpecies } from '@/lib/species';
import { BIOMES, CONSERVATION_LABELS_PT, CONSERVATION_LABELS_EN } from '@/lib/constants';
import { useI18n } from '@/lib/i18n';

export default function SpeciesDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { locale, t } = useI18n();
  const isPt = locale === 'pt-BR';

  const species = getSpeciesById(id);
  if (!species) {
    return (
      <div className="py-12 text-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {isPt ? 'Espécie não encontrada' : 'Species not found'}
        </h1>
        <Link href="/catalogo" className="mt-4 inline-block text-emerald-600 underline">
          {isPt ? 'Voltar ao catálogo' : 'Back to catalog'}
        </Link>
      </div>
    );
  }

  const name = isPt ? species.popularNamePt : species.popularNameEn;
  const description = isPt ? species.descriptionPt : species.descriptionEn;
  const funFacts = isPt ? species.funFactsPt : species.funFactsEn;
  const statusLabel = isPt
    ? CONSERVATION_LABELS_PT[species.conservationStatus]
    : CONSERVATION_LABELS_EN[species.conservationStatus];

  const related = species.relatedSpeciesIds
    ? getRelatedSpecies(species.relatedSpeciesIds)
    : [];

  const habitatBiomes = species.habitat.map((hid) =>
    BIOMES.find((b) => b.id === hid)
  ).filter(Boolean);

  return (
    <article className="mx-auto max-w-4xl">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-700">
          {species.images[0] ? (
            <Image
              src={species.images[0]}
              alt=""
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ) : null}
        </div>

        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {name}
          </h1>
          <p className="mt-1 text-lg italic text-slate-500 dark:text-slate-400">
            {species.scientificName}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <span
              className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium text-white"
              style={{
                backgroundColor:
                  species.conservationStatus === 'CR' || species.conservationStatus === 'EN'
                    ? '#b91c1c'
                    : species.conservationStatus === 'VU' || species.conservationStatus === 'NT'
                    ? '#ca8a04'
                    : '#15803d',
              }}
            >
              {statusLabel}
            </span>
            <span className="rounded-full bg-slate-200 px-3 py-1 text-sm font-medium text-slate-700 dark:bg-slate-600 dark:text-slate-200">
              {species.category === 'fauna' ? t('catalog.fauna') : t('catalog.flora')}
            </span>
          </div>

          <section className="mt-6" aria-labelledby="habitat-heading">
            <h2 id="habitat-heading" className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {isPt ? 'Habitat' : 'Habitat'}
            </h2>
            <p className="mt-1">
              {habitatBiomes.map((b) => (b ? (isPt ? b.namePt : b.nameEn) : '')).join(', ')}
            </p>
          </section>

          {species.distribution && (
            <section className="mt-4" aria-labelledby="distribution-heading">
              <h2 id="distribution-heading" className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {isPt ? 'Distribuição' : 'Distribution'}
              </h2>
              <p className="mt-1">{species.distribution}</p>
            </section>
          )}
        </div>
      </div>

      <section className="mt-10" aria-labelledby="description-heading">
        <h2 id="description-heading" className="text-xl font-semibold text-slate-900 dark:text-white">
          {isPt ? 'Descrição' : 'Description'}
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">{description}</p>
      </section>

      {funFacts.length > 0 && (
        <section className="mt-10" aria-labelledby="funfacts-heading">
          <h2 id="funfacts-heading" className="text-xl font-semibold text-slate-900 dark:text-white">
            {isPt ? 'Curiosidades' : 'Fun facts'}
          </h2>
          <ul className="mt-2 list-inside list-disc space-y-1 text-slate-600 dark:text-slate-300">
            {funFacts.map((fact, i) => (
              <li key={i}>{fact}</li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-10" aria-labelledby="related-heading">
          <h2 id="related-heading" className="text-xl font-semibold text-slate-900 dark:text-white">
            {isPt ? 'Espécies relacionadas' : 'Related species'}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {related.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/especie/${s.id}`}
                  className="focus-ring rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  {isPt ? s.popularNamePt : s.popularNameEn}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-10">
        <Link href="/catalogo" className="text-emerald-600 underline hover:no-underline dark:text-emerald-400">
          ← {isPt ? 'Voltar ao catálogo' : 'Back to catalog'}
        </Link>
      </p>
    </article>
  );
}
