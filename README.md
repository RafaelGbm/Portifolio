# Portfólio como API

Next.js (App Router) · React · TypeScript · Tailwind · Sanity.

| Rota | Papel |
| --- | --- |
| `GET /` | home: hero com response JSON, sobre, stack, destaques, certificações |
| `GET /projects?tag=React` | lista filtrável por query string |
| `GET /projects/[slug]` | detalhe do projeto |
| `POST /contact` | formulário com request/response ao vivo (usa `POST /api/contact`) |
| `404` / `500` | páginas de erro desenhadas |
| `/studio` | Sanity Studio embutido |

## Rodando

```bash
npm install
cp .env.example .env.local   # preencha o que precisar
npm run dev
```

## Conteúdo (Sanity)

Sem `NEXT_PUBLIC_SANITY_PROJECT_ID` o site usa o conteúdo local de `src/lib/seed.ts`.
Para ligar o Sanity:

1. Crie um projeto em https://sanity.io/manage e preencha `NEXT_PUBLIC_SANITY_PROJECT_ID` / `NEXT_PUBLIC_SANITY_DATASET`.
2. Em *API → CORS origins* adicione o domínio do site e `http://localhost:3000` (com credenciais).
3. Crie um token com permissão de escrita (`SANITY_WRITE_TOKEN`) e rode `npm run seed` para importar o conteúdo atual.
4. Edite tudo em `/studio`. O site revalida a cada 5 minutos.

## Como as animações funcionam

- A home é uma sequência de **cenas** (`components/Scene.tsx` + `.scene` no `globals.css`): cada seção é alta e tem um painel fixo de 100vh. O scroll só avança as animações de dentro (CSS `animation-timeline`, sem JS) e as cenas trocam em íris, no lugar.
- Scroll suave com inércia via **Lenis** (só com mouse).
- Cursor próprio, brilho que segue o mouse, botões magnéticos e spotlight nos cards: `components/Cursor.tsx`.
- Transição entre páginas `GET /rota → 200 OK`: `components/RouteTransition.tsx`.
- Sem suporte a `animation-timeline` (Firefox, Safari antigo), em telas < 1024px ou com "reduzir movimento", a home vira uma página normal.

## Dados que se atualizam sozinhos

`src/lib/dates.ts` calcula a idade (aniversário 25/04/1996) e o semestre da FIAP (fev/2024 – dez/2027).
Nos textos, use `{idade}` e `{semestre}` (também funciona no Sanity).

## Currículo

`public/CV.pdf` é gerado a partir de `docs/cv.html`. Para atualizar: edite o HTML e imprima em PDF (A4, sem cabeçalho/rodapé).
No Git Bash, use caminhos do Windows (`pwd -W`), senão o Edge não acha os arquivos:

```bash
W=$(pwd -W)
"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --no-pdf-header-footer   --print-to-pdf="$W/public/CV.pdf" "file:///$W/docs/cv.html"
```

## Contato

`POST /api/contact` valida o body, aplica honeypot e rate limit simples, e envia via EmailJS (REST).
Habilite "API calls from non-browser" no EmailJS e defina `EMAILJS_PRIVATE_KEY`.

## Windows: erro de SWC

Se `next dev/build` falhar com "Failed to load SWC binary" (`Invalid access to memory location`), use o SWC em WASM:

```bash
npm i --no-save @next/swc-wasm-nodejs@16.5.3
NEXT_TEST_WASM_DIR=$PWD/node_modules/@next/swc-wasm-nodejs npx next dev --webpack
```
