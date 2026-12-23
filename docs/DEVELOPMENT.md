# Guia de desenvolvimento

## Editar ou adicionar um projeto

Tudo em `lib/projetos.ts`. A ordem do array é a ordem da espiral em Trabalhos: motions, sites e designs.

1. Coloque a mídia em `public/media/projetos/<slug>/`.
2. Gere a capa (1600×900, mínimo 1280×720) e, se houver vídeo, um loop curto:
   ```bash
   ffmpeg -t 6 -i origem.mp4 -an -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720" \
     -c:v libx264 -crf 25 -pix_fmt yuv420p -movflags +faststart public/media/capas/<slug>.mp4
   ```
   A capa parada é `public/media/capas/<slug>.webp` e é obrigatória.
   Projeto com `loop` também passa atrás do retrato na abertura e precisa de `public/media/orbita/<slug>.mp4` e `.webp`, em 560×316.
3. Adicione o item. Se o projeto é um site, preencha `site` para aparecer o botão "Visitar o site".

## Ajustes comuns

| Quero mudar | Onde |
|---|---|
| Cores e fontes do site | `@theme` em `app/globals.css` |
| Altura e forma do brilho | `lib/brilho.ts` |
| Tempo de cada cena | os pares `vai(u, início, fim)` em `components/inicio/` |
| Serviços e trabalhos ligados a eles | `servicos` em `components/inicio/Servicos.tsx` |
| Tempo, ângulo e tamanho da espiral | constantes no topo de `components/inicio/Espiral.tsx` |
| Vídeo do reel | `public/media/home/reel.mp4` e `reel-mobile.mp4` |
| Produtos | `components/inicio/Produtos.tsx` |
| Clientes do anel | `marcas` em `components/inicio/Marcas.tsx` |

## Publicar

A Vercel publica a branch `main` a cada push. Outras branches geram um link de prévia.

O Worker é separado: `npm run deploy:worker`. Para trocar o e-mail que recebe os contatos,
edite `RECIPIENT` em `worker/index.js` e publique o Worker.

Os endereços antigos (`/pages/...`) redirecionam para `/projetos/...` em `next.config.ts`.
