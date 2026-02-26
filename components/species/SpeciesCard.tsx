'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { Species } from '@/types';
import { CONSERVATION_LABELS_PT, CONSERVATION_LABELS_EN } from '@/lib/constants';
import { useI18n } from '@/lib/i18n';

interface SpeciesCardProps {
  species: Species;
}

export function SpeciesCard({ species }: SpeciesCardProps) {
  const { locale } = useI18n();
  const isPt = locale === 'pt-BR';
  const name = isPt ? species.popularNamePt : species.popularNameEn;
  const statusLabel = isPt
    ? CONSERVATION_LABELS_PT[species.conservationStatus]
    : CONSERVATION_LABELS_EN[species.conservationStatus];

  return (
    <Link
      href={`/especie/${species.id}`}
      className="focus-ring group block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-700">
        {species.images[0] ? (
          <Image
            src={species.images[0]}
            alt=""
            fill
            className="object-cover transition group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 400px"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-400">
            Sem imagem
          </div>
        )}
        <span
          className="absolute right-2 top-2 rounded-full px-2 py-0.5 text-xs font-medium text-white shadow"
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
      </div>
      <div className="p-4">
        <h2 className="font-semibold text-slate-900 dark:text-white">{name}</h2>
        <p className="text-sm italic text-slate-500 dark:text-slate-400">
          {species.scientificName}
        </p>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
          {isPt ? species.descriptionPt : species.descriptionEn}
        </p>
      </div>
    </Link>
  );
}
