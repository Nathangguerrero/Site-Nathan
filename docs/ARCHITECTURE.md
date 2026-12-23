# Arquitetura

## Pastas

```
app/                    rotas: /, /projetos/[slug], /privacidade, 404, sitemap, robots
components/             Logo (o traço da assinatura; arquivos em public/media/logo), Navegacao, Cortina (troca de página), Rodape, Rolagem, Cookies
components/inicio/      cenas da home
components/projeto/     peças da página de projeto
lib/projetos.ts         conteúdo dos 16 projetos (fonte única)
lib/contatos.ts         redes e itens do menu
lib/palco.ts            liga o scroll às cenas
public/media/home/      retrato recortado, assinatura, foto, reel e vídeo dos serviços
public/media/marcas/    logos dos clientes
public/media/orbita/    loops leves que giram atrás do retrato
public/media/produtos/  logos e peças do Stalo Studio, do Prontfólio e do Banco de Direções
public/media/capas/     capas e loops dos projetos
public/media/projetos/  vídeos e imagens de cada projeto, uma pasta por slug
arquivo/                mídia do site antigo que o novo não usa; não é publicada
worker/                 Cloudflare Worker do formulário
```

## Cenas da home

`usePalco` chama uma função por quadro com `u`: quantas alturas de tela a seção já rolou. Cada cena
fica presa (`sticky`) e escreve direto no `style`, sem re-render. A ordem:

| Componente | O que acontece |
|---|---|
| `Inicio` | Retrato em preto e branco com os trabalhos girando atrás (`Orbita`); o brilho laranja sobe e uma cúpula preta fecha a tela |
| `Sobre` | A frase ocupa a tela; a foto dentro dela cresce, empurra as palavras e vira o "Sobre mim"; a tela racha ao meio e mostra o reel |
| `Espiral` | O reel encolhe e vira a primeira peça de uma espiral 3D com os 16 trabalhos; a luz de fundo pega a `cor` do projeto |
| `Servicos` | O quadro entre "O que" e "faço" cresce até virar o fundo do painel de abas; depois uma folha branca desce |
| `Marcas` | Anel 3D de clientes |
| `Produtos` | Stalo, Stalo Studio, Prontfólio e Banco de Direções, uma tela cada, com a seguinte cobrindo a anterior. A da agência fica em `Stalo.tsx` e usa o KV do site dela; a estrela de vidro é desenhada ao vivo por `lib/estrela.ts` (sem WebGL, entra uma imagem) |
| `Processo`, `Contato`, `Rodape` | Rolagem comum. O rodapé fecha com o nome e a assinatura da abertura (`Assinado`) |

- **Racha:** a cena do `Sobre` é renderizada duas vezes, cada cópia recortada de um lado.
- **Âncoras** (`#sobre`, `#trabalhos`, `#servicos`, `#marcas`) são marcadores dentro das cenas, no ponto
  em que o conteúdo já está legível. Mudou o tempo de uma cena, ajuste o `top` do marcador.
- **Projeto em popup:** na home, links de projeto abrem o `Popup` por cima da página e só a URL muda (`history.pushState`).
  Voltar, Esc, Fechar ou clicar fora fecham. Pelo link direto, abre a página inteira. O conteúdo é o mesmo componente, `Projeto`.
- **Atualizar:** recarregar a home, mesmo com popup aberto, volta para a abertura (script no `layout`).
- **Voltar para a home:** cada trabalho tem um marcador `#t-<slug>`; a `Cortina` grava o mais próximo antes de sair.
- **Logo no canto:** `.logo-viva` recorta o fundo invertido (`backdrop-filter` + máscara) e fica preta no claro e branca no escuro. Precisa ficar fora do `header`, que tem `view-transition-name`.
- **Desfoque na base:** `Base` é uma faixa fixa no pé da tela (e do popup) que desce para fora no fim da rolagem. O que fica preso embaixo usa `--pe` para não entrar nela.
- **Desfoque no topo:** `Topo` é uma faixa mais baixa e mais fraca atrás do menu. Na home só entra depois da abertura; o popup não tem.
- **Troca de página:** `Cortina` usa View Transitions; a página nova desce em três colunas arredondadas.

## Quando algo não está disponível

- **Sem WebGL2:** o brilho vira um degradê em CSS.
- **Sem View Transitions:** a página troca direto.
- **`prefers-reduced-motion`:** ignorado de propósito. As animações rodam sempre, para todo mundo.

## Formulário

`Contato.tsx` → reCAPTCHA invisível → `POST` para o Worker → Resend → e-mail.
Os segredos (`RESEND_API_KEY`, `RECAPTCHA_SECRET`) ficam só no Worker, que aceita apenas as
origens listadas em `worker/index.js`. Em localhost e em prévias da Vercel o envio é recusado.
