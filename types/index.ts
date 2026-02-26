/**
 * Biomas do Brasil (IBGE)
 */
export type BiomeId =
  | 'amazonia'
  | 'cerrado'
  | 'mata_atlantica'
  | 'caatinga'
  | 'pantanal'
  | 'pampa';

export interface Biome {
  id: BiomeId;
  namePt: string;
  nameEn: string;
  descriptionPt: string;
  descriptionEn: string;
  color: string;
  area?: string;
}

/**
 * Status de conservação (IUCN)
 */
export type ConservationStatus =
  | 'LC'   // Least Concern
  | 'NT'   // Near Threatened
  | 'VU'   // Vulnerable
  | 'EN'   // Endangered
  | 'CR'   // Critically Endangered
  | 'EW'   // Extinct in the Wild
  | 'EX'   // Extinct
  | 'DD'   // Data Deficient
  | 'NE';  // Not Evaluated

export type SpeciesCategory = 'fauna' | 'flora';

export interface Species {
  id: string;
  category: SpeciesCategory;
  scientificName: string;
  popularNamePt: string;
  popularNameEn: string;
  descriptionPt: string;
  descriptionEn: string;
  habitat: BiomeId[];
  conservationStatus: ConservationStatus;
  images: string[];
  funFactsPt: string[];
  funFactsEn: string[];
  distribution?: string;
  audioUrl?: string;
  relatedSpeciesIds?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface SpeciesDetail extends Species {
  gallery?: string[];
  threatLevelLabelPt: string;
  threatLevelLabelEn: string;
}

/**
 * Filtros do catálogo
 */
export interface SpeciesFilters {
  biome?: BiomeId;
  category?: SpeciesCategory;
  conservationStatus?: ConservationStatus;
  query?: string;
}

/**
 * Locale da aplicação
 */
export type Locale = 'pt-BR' | 'en';
