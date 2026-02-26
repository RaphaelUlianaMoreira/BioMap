# Tech Stack — BioExplorer Brasil

## Visão geral

Stack moderna e adequada para uma aplicação web de exploração de biodiversidade, com foco em tipagem, acessibilidade e manutenção.

## Core

| Tecnologia   | Versão  | Uso |
|-------------|---------|-----|
| **Next.js** | 14.x    | Framework React com App Router, SSR, roteamento e API routes (quando necessário). |
| **React**   | 18.x    | Interface e componentes. |
| **TypeScript** | 5.x  | Tipagem estática, tipos para espécies, biomas e filtros. |
| **Tailwind CSS** | 3.x | Estilização utilitária, tema (cores dos biomas), responsividade e dark mode. |

## Arquitetura

- **App Router:** rotas em `app/` com `layout.tsx` e `page.tsx` por rota.
- **Componentes:** reutilizáveis em `components/` (layout, species, etc.).
- **Lógica e dados:** funções em `lib/`, dados mock em `data/`.
- **Internacionalização:** contexto React em `lib/i18n.tsx` (PT-BR e EN), sem dependência de lib externa.

## Qualidade e acessibilidade

- **ESLint:** regras Next.js para consistência e boas práticas.
- **Acessibilidade:** uso de landmarks (`<header>`, `<main>`, `<nav>`), `aria-label`, `aria-labelledby`, `focus-ring` (estilo de foco visível), labels associados a inputs e botões com texto acessível.

## Responsividade

- Layout fluido com container e padding.
- Grids com `grid-cols-2` / `md:grid-cols-3` no catálogo.
- Breakpoints Tailwind (`sm`, `md`, `lg`) para mapa e cards.

## Produção

- Build: `npm run build`.
- Imagens: `next/image` com domínios configurados em `next.config.js` para URLs externas.
- Deploy: compatível com Vercel, Netlify ou qualquer host que suporte Next.js.
