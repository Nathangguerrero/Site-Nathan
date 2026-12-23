# Changelog

Todas as mudanças relevantes deste projeto são documentadas aqui.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/)
e [Versionamento Semântico](https://semver.org/lang/pt-BR/).

---

## [2.1.3] — 2026-12-23

- Trabalhos para de piscar na rolagem: o título não some mais na troca, os vídeos só tocam com a peça de frente e a logo não inverte de cor quando uma peça passa atrás.

---

## [2.1.2] — 2026-12-23

- Trabalhos em grupos: motions, sites e designs.
- "O que criei" começa por Prontfólio e Stalo Studio.
- Tela da Stalo no mesmo modelo das outras: logo grande no centro, texto curto e botão.
- Capa, vídeo e imagens do Banco de Direções com a setinha.

---

## [2.1.1] — 2026-12-23

- Setinha como logo do Banco de Direções na tela de "O que criei".
- Sai o desfoque atrás do menu.

---

## [2.1.0] — 2026-12-23

- Tela do Banco de Direções em "O que criei", com link também em Sobre mim e em Serviços.
- Projeto Stalo ganhou texto; Acampa 2033 ganhou o ano (2023).
- Quatro projetos novos em Trabalhos: Site da Stalo, Stalo Studio, Prontfólio e Banco de Direções, com botão para visitar o site.
- Símbolo de cada rede e marca ao lado dos links.
- Aspas em laranja em volta de "O que faço".
- Desfoque leve atrás do menu, depois da abertura.

---

## [2.0.1] — 2026-12-23

- Política de privacidade reescrita: inclui os dados do formulário, o reCAPTCHA e os serviços que recebem os dados.
- Botão na política para rever a escolha de cookies.

---

## [2.0.0] — 2026-12-23

### Site refeito do zero
- Migração de HTML/CSS/JS estáticos para **Next.js 16 + Tailwind CSS 4 + TypeScript**.
- Nova linguagem visual (retrato em preto e branco, brilho laranja, Inter Tight + Geist Mono) e novos textos na home.
- Home em cenas guiadas pelo scroll: cúpula, foto que cresce, tela que racha, showreel em tela cheia, espiral 3D de trabalhos, painel de serviços e anel 3D de marcas.
- Assinatura em laranja sobre o nome e logos da Stalo, Stalo Studio e Prontfólio na abertura e textos alinhados ao posicionamento atual (IA com direção, fundador da Stalo).
- Telas do Stalo Studio e do Prontfólio, com link para os sites.
- Projetos abrem em popup na home, com endereço próprio para compartilhar.
- Troca de página com a tela nova descendo em colunas.
- Páginas de projeto em `/projetos/<slug>`; endereços antigos redirecionam.
- Textos dos projetos apenas em português (as versões em inglês saíram).
- Mídia reunida em `public/media`, documentos em `docs/`; o que o site novo não usa foi para `arquivo/`.
- `lkc-con-chamada` e `asafe-quirino-aulas` foram unidas às páginas equivalentes.

---

## [1.2.1] — 2026-06-19

### Refatoração & limpeza
- **JS:** remove código morto (`updateArrows()`, const `success` órfã).
- **CSS:** remove regras mortas (`nav.nav-scrolled`, `.cf-success`) e corrige
  variáveis fantasma (`--cream`, `--font-display`, `--font-body`) que eram usadas
  sem nunca terem sido definidas.
- **HTML:** remove elemento `.cf-success` e comentário vazio órfãos.
- **Páginas de projeto (13):** remove scripts `/_vercel/*` duplicados nos iframes
  (a página pai já os carrega) e `postMessage` mortos (`cursorMove`, `closingVisible`,
  sem handler no `main.js`).
- **Config:** remove `vite.config.js` (build Vite não usado no deploy); `npm run dev`
  agora usa `devserver.mjs`; remove devDependency `vite`.
- **Conteúdo:** padroniza `© 2025 → © 2026` nas páginas de projeto.

---

## [1.2.0] — 2026-06-19

### Adicionado
- **reCAPTCHA v2 Invisible** no formulário de contato (proteção contra bots, sem fricção para o usuário).
- **Banner de cookies LGPD** — aparece após o loader, com animação de entrada/saída; aceitar/recusar persiste em `localStorage`.
- **Página de Política de Privacidade** (`/privacidade.html`) em conformidade com a LGPD.
- **Checkbox de privacidade** obrigatório no formulário antes do envio.
- **Página 404 animada** com canvas (partículas, pulsos, glitch) e botão de retorno.
- **Link de Política de Privacidade** no rodapé.
- **Nav encolhe horizontalmente** ao scrollar (animação fluida via `padding`/`gap`).
- **og:image único por página de projeto** — cada um dos 13 projetos agora tem a imagem correta ao ser compartilhado no WhatsApp/LinkedIn.

### Alterado
- **Google Analytics 4** agora carrega **somente após consentimento** (reCAPTCHA Consent Mode v2).
- **Hospedagem migrada de GitHub Pages → Vercel** (com rota 404 customizada via `vercel.json`).
- **Vercel Web Analytics** e **Speed Insights** adicionados a todas as páginas.

---

## [1.0.0] — 2026-06-01

Primeiro lançamento público em [nathangguerrero.com.br](https://nathangguerrero.com.br).

### Features
- **Hero** com vídeo de fundo, título com parallax e palavra que cicla (typewriter).
- **Seção "Quem sou eu"** com efeito de máscara "goo" na foto seguindo o mouse.
- **Drawer de projetos** — 13 estudos de caso abertos em `<iframe>`, com navegação por
  setas, swipe (mobile) e teclado.
- **Background animado** em Canvas (orbs com gradientes radiais) no desktop.
- **Scroll suave** (Lenis) + zoom de parallax nas seções (desktop).
- **Formulário de contato** integrado via Cloudflare Worker + Resend, com validação
  inteligente de e-mail/WhatsApp.
- **SEO** completo: meta description, Open Graph, Twitter Card, canonical, `robots.txt`,
  `sitemap.xml`.
- **Google Analytics 4** integrado.
- Versões **mobile dedicadas** dos vídeos pesados (hero e thumbnails).

### Performance
- Vídeos do hero e thumbnails recomprimidos (ex.: hero 14MB → 4MB; thumbs até −96%).
- Imagens 4K downscaladas para 1920px; assets de imagem reduzidos ~31%.
- Animações pesadas (Canvas, tilt 3D, Lenis, parallax) **desligadas no mobile**.
- Scripts não-bloqueantes; fontes com carregamento diferido.
- Lazy loading de vídeos dos cards e posters em todos os vídeos de projeto.

### Correções
- **Scroll mobile:** corrigido o bloqueio do scroll dentro do drawer no iOS
  (remoção de `transform`/`overflow` em ancestrais do iframe; `touch-action`).
- Trava de scroll do fundo ao abrir overlays sem travar o conteúdo interno.
- Teclado mobile não abre mais sozinho ao abrir o formulário.
- Foto da seção "sobre" agora segue e retorna suavemente com o mouse.
- Vídeos verticais ajustados para não estourar a tela no mobile.
- **SEO:** corrigido `og:image` que apontava para arquivo inexistente (preview de
  compartilhamento quebrado).

### Acessibilidade
- Contraste do texto secundário nas páginas de projeto corrigido para WCAG AA
  (`#5a5a5a` → `#909090`, 2.87:1 → 6.20:1).
- `aria-label` nos links de logo (antes sem nome acessível).

### Qualidade & manutenção
- Estrutura de pastas/arquivos padronizada em **kebab-case** (pastas e mídia de projeto),
  garantindo compatibilidade com servidores case-sensitive.
- Remoção de código morto (`src/` legado, imagens não usadas, variáveis órfãs).
- Config de ESLint, `.editorconfig`, scripts de `minify`/`lint`/`deploy:worker`.
- Worker: CORS restrito a origens autorizadas + escape de HTML nos inputs.
- Documentação: README, DEVELOPMENT, ARCHITECTURE, CHANGELOG.

### Migração
- Provedor de e-mail do formulário migrado de **EmailJS → Resend** (via Cloudflare Worker),
  tirando qualquer credencial do frontend.

---

[1.0.0]: https://github.com/Nathangguerrero/Site-Nathan
