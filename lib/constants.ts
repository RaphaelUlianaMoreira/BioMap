import type { Biome } from '@/types';

export const BIOMES: Biome[] = [
  {
    id: 'amazonia',
    namePt: 'Amazônia',
    nameEn: 'Amazon',
    descriptionPt: 'Maior floresta tropical do mundo.',
    descriptionEn: 'World\'s largest tropical rainforest.',
    color: '#2D5A27',
    area: '~5,5 milhões km²',
  },
  {
    id: 'cerrado',
    namePt: 'Cerrado',
    nameEn: 'Cerrado',
    descriptionPt: 'Savana com grande biodiversidade.',
    descriptionEn: 'Savanna with great biodiversity.',
    color: '#8B6914',
    area: '~2 milhões km²',
  },
  {
    id: 'mata_atlantica',
    namePt: 'Mata Atlântica',
    nameEn: 'Atlantic Forest',
    descriptionPt: 'Floresta costeira em grande parte devastada.',
    descriptionEn: 'Coastal forest largely devastated.',
    color: '#1B5E20',
    area: '~1,3 milhões km²',
  },
  {
    id: 'caatinga',
    namePt: 'Caatinga',
    nameEn: 'Caatinga',
    descriptionPt: 'Bioma exclusivamente brasileiro, semiárido.',
    descriptionEn: 'Exclusively Brazilian biome, semi-arid.',
    color: '#C4A35A',
    area: '~844 mil km²',
  },
  {
    id: 'pantanal',
    namePt: 'Pantanal',
    nameEn: 'Pantanal',
    descriptionPt: 'Maior planície alagada do mundo.',
    descriptionEn: 'World\'s largest wetland.',
    color: '#5D8A66',
    area: '~150 mil km²',
  },
  {
    id: 'pampa',
    namePt: 'Pampa',
    nameEn: 'Pampa',
    descriptionPt: 'Campos sulinos.',
    descriptionEn: 'Southern grasslands.',
    color: '#7CB342',
    area: '~176 mil km²',
  },
];

export const CONSERVATION_LABELS_PT: Record<string, string> = {
  LC: 'Pouco preocupante',
  NT: 'Quase ameaçada',
  VU: 'Vulnerável',
  EN: 'Em perigo',
  CR: 'Em perigo crítico',
  EW: 'Extinta na natureza',
  EX: 'Extinta',
  DD: 'Dados insuficientes',
  NE: 'Não avaliada',
};

export const CONSERVATION_LABELS_EN: Record<string, string> = {
  LC: 'Least Concern',
  NT: 'Near Threatened',
  VU: 'Vulnerable',
  EN: 'Endangered',
  CR: 'Critically Endangered',
  EW: 'Extinct in the Wild',
  EX: 'Extinct',
  DD: 'Data Deficient',
  NE: 'Not Evaluated',
};
