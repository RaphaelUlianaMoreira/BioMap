# Estrutura do Projeto — BioExplorer Brasil

## Árvore de pastas

```
BioMap/
├── app/                      # Next.js App Router
│   ├── layout.tsx            # Layout raiz (Header + I18n)
│   ├── page.tsx              # Página inicial
│   ├── globals.css           # Estilos globais + Tailwind
│   ├── mapa/
│   │   └── page.tsx          # Mapa interativo dos biomas
│   ├── catalogo/
│   │   └── page.tsx          # Catálogo com filtros
│   ├── especie/
│   │   └── [id]/
│   │       └── page.tsx      # Página de detalhe da espécie
│   └── quiz/
│       └── page.tsx          # Quiz (placeholder)
├── components/
│   ├── layout/
│   │   └── Header.tsx        # Cabeçalho + navegação + seletor de idioma
│   └── species/
│       └── SpeciesCard.tsx   # Card de espécie no catálogo
├── lib/
│   ├── constants.ts          # Biomas, labels de conservação
│   ├── i18n.tsx              # Contexto PT-BR / EN
│   └── species.ts            # Funções de dados (getSpecies, getSpeciesById)
├── data/
│   └── species.ts            # Dados mock das espécies
├── types/
│   └── index.ts              # Tipos TypeScript (Biome, Species, etc.)
├── docs/
│   ├── ESTRUTURA.md          # Este arquivo
│   ├── TECNOLOGIAS.md        # Tech stack
│   ├── MODELAGEM.md          # Modelagem de dados
│   └── ROADMAP.md            # Roadmap de desenvolvimento
├── public/                   # Assets estáticos
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## Convenções

- **Rotas:** PT-BR nas URLs (`/mapa`, `/catalogo`, `/especie/[id]`, `/quiz`).
- **Componentes:** PascalCase; um componente por arquivo.
- **Hooks e lib:** camelCase; funções puras em `lib/`, dados em `data/`.
- **Tipos:** centralizados em `types/index.ts`.
- **Idiomas:** conteúdo em português por padrão; chaves de tradução em `lib/i18n.tsx`.
