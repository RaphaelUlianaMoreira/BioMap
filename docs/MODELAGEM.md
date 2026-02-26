# Modelagem de Dados — BioExplorer Brasil

## Estratégia

- **Front-end primeiro:** tipos e dados mock em TypeScript para desenvolvimento e UI.
- **Fonte única:** biomas e labels de conservação em `lib/constants.ts`; espécies em `data/species.ts`.
- **Pronto para evolução:** modelos pensados para futura API ou CMS (campos como `id`, `createdAt`, `updatedAt`).

## Entidades

### Biome

Representa os seis biomas oficiais do Brasil.

| Campo         | Tipo   | Descrição |
|---------------|--------|-----------|
| id            | BiomeId| Identificador (amazonia, cerrado, mata_atlantica, caatinga, pantanal, pampa). |
| namePt / nameEn | string | Nome em PT e EN. |
| descriptionPt / descriptionEn | string | Descrição curta. |
| color         | string | Cor hex para mapa e UI. |
| area          | string | Área aproximada (opcional). |

### Species

Representa uma espécie (fauna ou flora).

| Campo               | Tipo               | Descrição |
|---------------------|--------------------|-----------|
| id                  | string             | Slug único (ex.: onca-pintada). |
| category            | 'fauna' \| 'flora' | Categoria. |
| scientificName      | string             | Nome científico. |
| popularNamePt / popularNameEn | string | Nome popular. |
| descriptionPt / descriptionEn | string | Descrição. |
| habitat             | BiomeId[]          | Biomas onde ocorre. |
| conservationStatus  | ConservationStatus | IUCN (LC, NT, VU, EN, CR, etc.). |
| images              | string[]           | URLs de imagens. |
| funFactsPt / funFactsEn | string[]       | Curiosidades. |
| distribution        | string?            | Distribuição geográfica. |
| audioUrl            | string?            | Áudio (ex.: vocalização). |
| relatedSpeciesIds   | string[]?          | IDs de espécies relacionadas. |

### ConservationStatus

Valores alinhados à IUCN: `LC`, `NT`, `VU`, `EN`, `CR`, `EW`, `EX`, `DD`, `NE`. Labels em PT e EN em `lib/constants.ts`.

### Filtros (SpeciesFilters)

- `biome?: BiomeId`
- `category?: 'fauna' | 'flora'`
- `conservationStatus?: ConservationStatus`
- `query?: string` (busca por nome popular ou científico)

## Fluxo de dados

1. **Catálogo:** `getSpecies(filters)` em `lib/species.ts` filtra o array de espécies conforme query params da URL.
2. **Detalhe:** `getSpeciesById(id)` + `getRelatedSpecies(ids)` para a página da espécie.
3. **Mapa:** lista de biomas em `BIOMES`; links para `/catalogo?bioma=...`.

## Evolução futura

- Substituir `data/species.ts` por chamadas a API (REST ou GraphQL) ou CMS (ex.: headless).
- Adicionar galeria (array de imagens), áudio e metadados extras sem quebrar os tipos atuais.
- Quiz: novo tipo `QuizQuestion` e dados em `data/quiz.ts` quando o modo educativo for implementado.
