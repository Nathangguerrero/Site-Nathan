# Nathan Guerrero: Portfólio

Portfólio de **Nathan Guerrero**: estratégia, direção criativa e audiovisual.
Uma página de cenas: cada trecho do scroll transforma uma cena na próxima, do retrato ao rodapé.

🔗 **Produção:** [nathangguerrero.com.br](https://nathangguerrero.com.br)

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16 (App Router, tudo estático) + React 19 + TypeScript |
| Estilo | Tailwind CSS 4 (tokens em `app/globals.css`) |
| Cenas | CSS 3D e recortes guiados pelo scroll (`lib/palco.ts`); brilho em WebGL2 (`lib/brilho.ts`) |
| Movimento | Lenis (scroll) + View Transitions (troca de página) |
| Fontes | Inter Tight e Geist Mono, via `next/font` |
| Formulário | Cloudflare Worker + Resend + reCAPTCHA (pasta `worker/`) |
| Hospedagem | Vercel |

## Rodando

```bash
npm install
npm run dev        # http://localhost:3456
npm run build && npm start
npm run lint && npm run typecheck
```

Como as peças se encaixam: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
Como editar conteúdo e publicar: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).
