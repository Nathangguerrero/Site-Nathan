import type { Metadata } from "next";
import { ReverCookies } from "@/components/ReverCookies";

export const metadata: Metadata = { title: "Política de Privacidade", alternates: { canonical: "/privacidade" } };

const email = "nathan201rp@gmail.com";

function Fora({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="underline underline-offset-4" href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

const Email = () => (
  <a className="underline underline-offset-4" href={`mailto:${email}`}>
    {email}
  </a>
);

const Titulo = ({ children }: { children: React.ReactNode }) => <h2 className="pt-6 text-2xl font-semibold">{children}</h2>;
const Lista = ({ children }: { children: React.ReactNode }) => <ul className="list-disc space-y-1 pl-6">{children}</ul>;

export default function Privacidade() {
  return (
    <article className="margem min-h-svh space-y-4 bg-claro pt-36 pb-24 text-lg leading-relaxed [&>*]:max-w-[44em]">
      <h1 className="titulo pb-6 text-[clamp(2.4rem,6vw,6rem)]">Política de Privacidade</h1>
      <p className="opacity-70">Última atualização: 23 de dezembro de 2026</p>

      <p>
        Esta política explica quais dados o site <strong>nathangguerrero.com.br</strong> coleta, para que servem e como você pode pedir acesso ou exclusão, conforme a{" "}
        <strong>Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018)</strong>.
      </p>

      <Titulo>1. Responsável pelos dados</Titulo>
      <p>
        Nathan Guerrero
        <br />
        E-mail: <Email />
      </p>

      <Titulo>2. Quais dados são coletados</Titulo>
      <p>
        <strong>Quando você envia o formulário de contato:</strong>
      </p>
      <Lista>
        <li>Nome</li>
        <li>E-mail ou número de WhatsApp</li>
        <li>O tipo de projeto que você marcar</li>
        <li>A mensagem que você escrever</li>
      </Lista>
      <p>
        <strong>Para proteger o formulário contra spam:</strong> o Google reCAPTCHA é carregado quando você chega perto do formulário e analisa dados como endereço IP, informações do navegador e
        interações com a página. Ele pode usar cookies próprios.
      </p>
      <p>
        <strong>Se você aceitar os cookies:</strong> o Google Analytics registra páginas visitadas, tempo de permanência, tipo de dispositivo e navegador, localização aproximada e origem do acesso.
      </p>
      <p>
        <strong>Em todas as visitas:</strong> a Vercel, que hospeda o site, processa dados técnicos da conexão, como o endereço IP, e gera estatísticas agregadas de visitas e velocidade, sem usar
        cookies.
      </p>

      <Titulo>3. Para que são usados</Titulo>
      <Lista>
        <li>Dados do formulário: responder seu contato e conversar sobre o projeto.</li>
        <li>reCAPTCHA: evitar spam e envios automáticos.</li>
        <li>Analytics e estatísticas: entender as visitas e melhorar o site.</li>
      </Lista>
      <p>Seus dados não são vendidos nem usados para publicidade.</p>

      <Titulo>4. Base legal</Titulo>
      <Lista>
        <li>Formulário: seu consentimento, dado ao marcar a caixa antes de enviar, e as conversas iniciais para um possível contrato, a seu pedido (art. 7º, I e V, da LGPD).</li>
        <li>Google Analytics: seu consentimento no aviso de cookies (art. 7º, I).</li>
        <li>Proteção contra spam, hospedagem e estatísticas sem cookies: legítimo interesse em manter o site seguro e funcionando (art. 7º, IX).</li>
      </Lista>

      <Titulo>5. Cookies</Titulo>
      <p>
        Os cookies do Google Analytics só são ativados depois que você aceita. Sua escolha fica salva no seu navegador e você pode mudar de ideia quando quiser. Este botão apaga a escolha e os cookies
        do Analytics, e o aviso aparece de novo:
      </p>
      <ReverCookies />

      <Titulo>6. Com quem são compartilhados</Titulo>
      <p>Os dados passam apenas pelos serviços que fazem o site funcionar:</p>
      <Lista>
        <li>
          <strong>Cloudflare</strong>: recebe o envio do formulário e confere se o domínio do e-mail existe (<Fora href="https://www.cloudflare.com/privacypolicy/">política</Fora>).
        </li>
        <li>
          <strong>Resend</strong>: transforma o formulário em e-mail (<Fora href="https://resend.com/legal/privacy-policy">política</Fora>).
        </li>
        <li>
          <strong>Google</strong>: Gmail, onde a mensagem chega, reCAPTCHA e Analytics (<Fora href="https://policies.google.com/privacy">política</Fora>).
        </li>
        <li>
          <strong>Vercel</strong>: hospedagem e estatísticas (<Fora href="https://vercel.com/legal/privacy-policy">política</Fora>).
        </li>
      </Lista>
      <p>Essas empresas podem processar os dados fora do Brasil, inclusive nos Estados Unidos. Se você preferir chamar no WhatsApp ou nas redes sociais, valem as políticas de cada plataforma.</p>

      <Titulo>7. Por quanto tempo ficam guardados</Titulo>
      <p>
        O site não tem banco de dados próprio. As mensagens do formulário ficam no e-mail de Nathan Guerrero enquanto forem necessárias para o contato ou o projeto, ou até você pedir a exclusão, salvo
        quando a lei exigir a guarda. Os serviços da lista acima podem manter registros técnicos pelos prazos das próprias políticas.
      </p>

      <Titulo>8. Seus direitos</Titulo>
      <p>Pela LGPD, você pode pedir, a qualquer momento:</p>
      <Lista>
        <li>A confirmação de que seus dados são tratados e o acesso a eles</li>
        <li>A correção de dados incompletos ou errados</li>
        <li>A exclusão dos dados</li>
        <li>A portabilidade dos dados</li>
        <li>Informações sobre com quem eles foram compartilhados</li>
        <li>A retirada do consentimento</li>
      </Lista>
      <p>
        É só escrever para <Email />. Você também pode reclamar à <Fora href="https://www.gov.br/anpd/pt-br">Autoridade Nacional de Proteção de Dados (ANPD)</Fora>.
      </p>

      <Titulo>9. Mudanças nesta política</Titulo>
      <p>Se algo mudar, o texto desta página é atualizado junto com a data no topo.</p>
    </article>
  );
}
