# KALVEX SYSTEMS | WAVELOCK

Website institucional multilíngue em Next.js App Router, TypeScript e CSS. A aplicação apresenta WAVELOCK como solução da KALVEX SYSTEMS para isolamento RF de dispositivos móveis em fluxos de perícia digital, com foco no apoio à preservação de evidências e aos procedimentos da cadeia de custódia. O site está disponível em português brasileiro, inglês e espanhol. A cadeia de custódia também exige protocolos e registros mantidos pela organização responsável.

## Requisitos

- Node.js 20.9 ou superior.
- npm.

## Execução local

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`. A raiz redireciona para `/pt-br`. As rotas disponíveis incluem `/pt-br/produto/wavelock`, `/pt-br/contato`, `/en/product/wavelock`, `/en/contact`, `/es/producto/wavelock` e `/es/contacto`.

## Verificações

```bash
npm run lint
npm run typecheck
npm run build
```

## Publicação contínua com Vercel

O repositório já possui `vercel.json` com o framework Next.js, instalação reproduzível por `npm ci` e build por `npm run build`. Para ativar publicação automática, conecte `danielwermann/kalvex-wave-lock-website` a uma conta Vercel:

1. No Vercel, importe o repositório GitHub acima e crie o projeto.
2. Mantenha a raiz do projeto como `.` e a branch de produção como `main`.
3. Confirme o framework Next.js e faça o primeiro deploy.

Depois da conexão, os pushes para `main` publicam uma nova versão de produção; outras branches e pull requests recebem deployments de preview. A URL `*.vercel.app` gerada pelo Vercel permite visualizar o site sem comprar um domínio. Para um domínio próprio, adicione-o nas configurações do projeto quando estiver disponível.

O canonical, Open Graph, sitemap e robots usam `VERCEL_PROJECT_PRODUCTION_URL` automaticamente. Se necessário, `NEXT_PUBLIC_SITE_URL` pode sobrescrever esse endereço com a URL pública definitiva. Localmente, o fallback é `http://localhost:3000`. Não há credenciais nem serviços externos no código.

## Formulário comercial

O formulário apresenta campos, labels, validação nativa e aviso traduzido, mas ainda não transmite nem armazena dados e nunca exibe confirmação de envio. Para ativá-lo, conecte um provedor autorizado por uma rota server-side (por exemplo, Route Handler), valide novamente os campos no servidor, adicione proteção contra spam e configure credenciais em variáveis de ambiente privadas. Atualize o texto de privacidade e a mensagem de sucesso somente após essa integração funcionar. Nenhum endereço de recebimento foi presumido.

## Conteúdo e marca pendentes de validação

- As imagens fornecidas estão integradas em `public/images` (hero, frente, detalhe, interior, aplicação e social). Confirmar que cada detalhe visível corresponde à configuração comercial do WAVELOCK e que os direitos de publicação estão liberados.
- Confirmar dimensões, peso, materiais, frequências, atenuação, dispositivos, condições operacionais e certificações antes de publicar valores.
- Validar aplicações e linguagem técnica do produto com a equipe responsável.
- Revisar os logotipos vetoriais provisórios antes de tratá-los como identidade oficial aprovada.
- Definir o provedor do formulário, responsável pela privacidade, política de privacidade final, endereço público e domínio.

## Manutenção

As traduções e slugs estão em `src/lib/content.ts`. Componentes ficam em `src/components`; estilos globais em `src/app/globals.css` e `src/app/product-media.css`; SVGs editáveis em `public/brand`, ícone em `public/icons` e imagens do produto em `public/images`. Mantenha textos alternativos traduzidos e proporções reservadas ao substituir imagens. Os links de idioma preservam a seção equivalente. Não inserir dados técnicos sem validação.

## Verificações executadas

- `npm install`: concluído; lockfile registrado.
- `npm run lint`: aprovado sem avisos.
- `npm run typecheck`: aprovado.
- `npm run build`: aprovado com Next.js 16.4.1.
- `npm audit`: 0 vulnerabilidades reportadas.
- Smoke test HTTP em servidor de produção: `/` redirecionou para `/pt-br`; páginas inicial, produto e contato responderam 200 nos três idiomas; rota inexistente respondeu 404.
- Configuração Vercel: build via `npm ci` e `npm run build`; a publicação automática começa após conectar o repositório à conta Vercel.

Não foi executada uma auditoria visual automatizada em navegador; a revisão de layout foi feita por inspeção do código responsivo e validação das páginas renderizadas via HTTP.

## Estado inicial

O repositório continha apenas `read.me` e `.gitignore`, sem aplicação, assets ou dependências. O website foi criado sobre esse estado, sem substituir código de produto existente.
