import type { Species, SpeciesFilters, BiomeId } from '@/types';
import { SPECIES } from '@/data/species';

export function getSpecies(filters?: SpeciesFilters): Species[] {
  let list = [...SPECIES];

  if (filters?.biome) {
    list = list.filter((s) => s.habitat.includes(filters.biome as BiomeId));
  }
  if (filters?.category) {
    list = list.filter((s) => s.category === filters.category);
  }
  if (filters?.conservationStatus) {
    list = list.filter((s) => s.conservationStatus === filters.conservationStatus);
  }
  if (filters?.query?.trim()) {
    const q = filters.query.toLowerCase().trim();
    list = list.filter(
      (s) =>
        s.popularNamePt.toLowerCase().includes(q) ||
        s.popularNameEn.toLowerCase().includes(q) ||
        s.scientificName.toLowerCase().includes(q)
    );
  }

  return list;
}

export function getSpeciesById(id: string): Species | undefined {
  return SPECIES.find((s) => s.id === id);
}

export function getRelatedSpecies(ids: string[]): Species[] {
  return ids
    .map((id) => getSpeciesById(id))
    .filter((s): s is Species => s != null);
}
