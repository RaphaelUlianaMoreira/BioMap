import type { Species } from '@/types';

/**
 * Catálogo de espécies (mock inicial).
 * Em produção pode vir de CMS, API ou banco de dados.
 */
export const SPECIES: Species[] = [
  {
    id: 'onca-pintada',
    category: 'fauna',
    scientificName: 'Panthera onca',
    popularNamePt: 'Onça-pintada',
    popularNameEn: 'Jaguar',
    descriptionPt:
      'Maior felino das Américas. Ocorre na Amazônia, Mata Atlântica, Cerrado e Pantanal. Predador de topo de cadeia.',
    descriptionEn:
      'Largest cat in the Americas. Found in Amazon, Atlantic Forest, Cerrado and Pantanal. Apex predator.',
    habitat: ['amazonia', 'mata_atlantica', 'cerrado', 'pantanal'],
    conservationStatus: 'NT',
    images: [
      'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=800',
    ],
    funFactsPt: [
      'Único grande felino que morde o crânio da presa.',
      'Boa nadadora e sobe em árvores.',
    ],
    funFactsEn: [
      'Only big cat that bites through the skull of its prey.',
      'Good swimmer and climber.',
    ],
    distribution: 'América do Sul e Central',
    relatedSpeciesIds: ['tamandua-bandeira'],
  },
  {
    id: 'tamandua-bandeira',
    category: 'fauna',
    scientificName: 'Myrmecophaga tridactyla',
    popularNamePt: 'Tamanduá-bandeira',
    popularNameEn: 'Giant anteater',
    descriptionPt:
      'Grande mamífero que se alimenta de formigas e cupins. Ocorre em Cerrado, Pantanal e bordas da Amazônia.',
    descriptionEn:
      'Large mammal that feeds on ants and termites. Found in Cerrado, Pantanal and Amazon edges.',
    habitat: ['cerrado', 'pantanal', 'amazonia'],
    conservationStatus: 'VU',
    images: [
      'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800',
    ],
    funFactsPt: [
      'Pode comer até 30 mil insetos por dia.',
      'Língua pode medir 60 cm.',
    ],
    funFactsEn: [
      'Can eat up to 30,000 insects per day.',
      'Tongue can measure 60 cm.',
    ],
    distribution: 'América do Sul',
    relatedSpeciesIds: ['onca-pintada'],
  },
  {
    id: 'ipê-amarelo',
    category: 'flora',
    scientificName: 'Handroanthus chrysanthus',
    popularNamePt: 'Ipê-amarelo',
    popularNameEn: 'Yellow ipê',
    descriptionPt:
      'Árvore símbolo do Brasil, floresce no fim do inverno. Ocorre em vários biomas.',
    descriptionEn:
      'Symbolic tree of Brazil, blooms in late winter. Found in several biomes.',
    habitat: ['cerrado', 'mata_atlantica', 'caatinga', 'pantanal'],
    conservationStatus: 'LC',
    images: [
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800',
    ],
    funFactsPt: [
      'Flor nacional em alguns países.',
      'Madeira muito resistente.',
    ],
    funFactsEn: [
      'National flower in some countries.',
      'Very resistant wood.',
    ],
    distribution: 'América do Sul tropical e subtropical',
  },
];
