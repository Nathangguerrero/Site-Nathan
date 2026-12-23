export const stalo = "https://staloagc.com.br";
export const studio = "https://studio.staloagc.com.br";
export const prontfolio = "https://prontfolio.staloagc.com.br";
export const banco = "https://prompts.nathangguerrero.com.br";
export const whatsapp = "https://wa.me/message/BRF6FEVIYATUA1";
export const redes = [
  { nome: "Instagram", url: "https://www.instagram.com/nathangguerrero/" },
  { nome: "LinkedIn", url: "https://www.linkedin.com/in/nathan-guerrero-235732366/" },
  { nome: "WhatsApp", url: whatsapp },
];
/** As que aparecem fora do menu e do rodapé. */
export const redesPrincipais = redes.filter((r) => r.nome !== "WhatsApp");
export const secoes = [
  { alvo: "sobre", nome: "Sobre mim" },
  { alvo: "trabalhos", nome: "Trabalhos" },
  { alvo: "servicos", nome: "Serviços" },
  { alvo: "marcas", nome: "Marcas" },
  { alvo: "produtos", nome: "O que criei" },
  { alvo: "processo", nome: "Processo" },
  { alvo: "contato", nome: "Contato" },
];
