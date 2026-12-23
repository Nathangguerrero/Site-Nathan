import type { Metadata } from "next";

export const metadata: Metadata = { title: "Política de Privacidade", alternates: { canonical: "/privacidade" } };

export default function Privacidade() {
  return (
    <article className="margem min-h-svh space-y-4 bg-claro pt-36 pb-24 text-lg leading-relaxed [&>*]:max-w-[44em]">
      <h1 className="titulo pb-6 text-[clamp(2.4rem,6vw,6rem)]">Política de Privacidade</h1>
      <p className="opacity-70">Última atualização: junho de 2026</p>

      <p>
        Esta Política de Privacidade descreve como os dados dos visitantes do site <strong>nathangguerrero.com.br</strong> são coletados e utilizados, em conformidade com a{" "}
        <strong>Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018)</strong>.
      </p>

      <h2 className="pt-6 text-2xl font-semibold">1. Responsável pelo tratamento</h2>
      <p>
        Nathan Guerrero
        <br />
        E-mail:{" "}
        <a className="underline underline-offset-4" href="mailto:nathan201rp@gmail.com">
          nathan201rp@gmail.com
        </a>
      </p>

      <h2 className="pt-6 text-2xl font-semibold">2. Dados coletados</h2>
      <p>
        Este site não coleta dados pessoais diretamente. Porém, ao aceitar os cookies, a ferramenta <strong>Google Analytics (GA4)</strong> pode registrar automaticamente:
      </p>
      <ul className="list-disc space-y-1 pl-6">
        <li>Endereço IP (anonimizado)</li>
        <li>Páginas visitadas e tempo de permanência</li>
        <li>Tipo de dispositivo, navegador e sistema operacional</li>
        <li>País e cidade aproximada de acesso</li>
        <li>Origem do tráfego (busca orgânica, direto, redes sociais etc.)</li>
      </ul>

      <h2 className="pt-6 text-2xl font-semibold">3. Finalidade do tratamento</h2>
      <p>
        Os dados de analytics são utilizados exclusivamente para entender o comportamento dos visitantes e melhorar a experiência do site. Nenhum dado é vendido ou compartilhado com terceiros para
        fins comerciais.
      </p>

      <h2 className="pt-6 text-2xl font-semibold">4. Base legal (LGPD)</h2>
      <p>
        O tratamento ocorre com base no <strong>consentimento</strong> do titular (Art. 7º, I da LGPD). O visitante pode revogar o consentimento a qualquer momento clicando em &quot;Recusar&quot; no
        banner de cookies ou limpando os dados do navegador.
      </p>

      <h2 className="pt-6 text-2xl font-semibold">5. Cookies</h2>
      <p>
        Utilizamos cookies de analytics do Google Analytics 4. Os cookies são ativados apenas após consentimento explícito. Você pode gerenciá-los nas configurações do seu navegador ou através do{" "}
        <a className="underline underline-offset-4" href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">
          opt-out do Google Analytics
        </a>
        .
      </p>

      <h2 className="pt-6 text-2xl font-semibold">6. Compartilhamento de dados</h2>
      <p>
        Os dados coletados via Google Analytics são processados pelo Google LLC, sujeito à{" "}
        <a className="underline underline-offset-4" href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          Política de Privacidade do Google
        </a>
        . Não há compartilhamento com outras entidades.
      </p>

      <h2 className="pt-6 text-2xl font-semibold">7. Direitos do titular</h2>
      <p>Nos termos da LGPD, você tem direito a:</p>
      <ul className="list-disc space-y-1 pl-6">
        <li>Confirmar a existência de tratamento de dados</li>
        <li>Acessar os dados coletados</li>
        <li>Solicitar a correção de dados incompletos ou inexatos</li>
        <li>Solicitar a exclusão dos dados</li>
        <li>Revogar o consentimento a qualquer momento</li>
        <li>Obter informações sobre o compartilhamento de dados</li>
      </ul>
      <p>
        Para exercer qualquer um desses direitos, entre em contato pelo e-mail:{" "}
        <a className="underline underline-offset-4" href="mailto:nathan201rp@gmail.com">
          nathan201rp@gmail.com
        </a>
      </p>

      <h2 className="pt-6 text-2xl font-semibold">8. Retenção dos dados</h2>
      <p>O Google Analytics retém dados por padrão por 14 meses, conforme configuração da plataforma. Não armazenamos dados em servidores próprios.</p>

      <h2 className="pt-6 text-2xl font-semibold">9. Alterações nesta política</h2>
      <p>Esta política pode ser atualizada periodicamente. Mudanças significativas serão sinalizadas pela data de &quot;última atualização&quot; no topo desta página.</p>
    </article>
  );
}
