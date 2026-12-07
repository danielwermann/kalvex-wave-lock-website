# KALVEX | Site institucional

Site de uma página da KALVEX Comércio de Equipamentos de Informática Ltda. (Tubarão/SC): revenda de computadores empresariais, notebooks, peças e periféricos para empresas e órgãos públicos. Não há loja, carrinho nem catálogo. O visitante pede orçamento por WhatsApp ou e-mail.

Feito em Next.js (App Router), TypeScript e CSS puro, sem serviços externos.

## Onde editar

- `src/lib/empresa.ts`: dados cadastrais e contatos (CNPJ, IE, e-mail, telefone/WhatsApp, cidade).
- `src/app/page.tsx`: textos da página (linhas de produto, passos, seção de órgãos públicos).
- `src/app/globals.css`: estilos.
- `public/brand/kalvex-systems.svg` e `public/icons/favicon.svg`: logotipo e ícone.

Os endereços do site antigo (`/pt-br`, `/en`, `/es` e subpáginas) redirecionam para a página inicial (`next.config.ts`).

## Rodar localmente

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Verificações

```bash
npm run lint
npm run typecheck
npm run build
```

## Publicação (Vercel)

O `vercel.json` já define a instalação (`npm ci`) e o build (`npm run build`). Com o repositório conectado ao Vercel, cada push em `main` publica em produção. Canonical, sitemap e robots usam `VERCEL_PROJECT_PRODUCTION_URL`, ou `NEXT_PUBLIC_SITE_URL` quando definida.
