import { Contato } from "@/components/inicio/Contato";
import { Inicio } from "@/components/inicio/Inicio";
import { Processo } from "@/components/inicio/Processo";
import { Produtos } from "@/components/inicio/Produtos";
import { Servicos } from "@/components/inicio/Servicos";
import { Sobre } from "@/components/inicio/Sobre";
import { Popup } from "@/components/projeto/Popup";
import { Rodape } from "@/components/Rodape";

export default function Pagina() {
  return (
    <div className="bg-preto">
      <Inicio />
      <Sobre />
      <Servicos />
      <Produtos />
      <div className="overflow-hidden rounded-b-[2.5rem]">
        <Processo />
      </div>
      <Rodape>
        <Contato />
      </Rodape>
      <Popup />
    </div>
  );
}
