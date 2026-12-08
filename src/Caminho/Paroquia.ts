import Comunidade from "./Comunidade";
import Diocese from "./Diocese";
import Endereco from "./Endereco";
import Presbitero from "./Presbitero";
import Setor from "./Setor";

export default interface Paroquia {
  id: number;
  descricao: string;
  diocese: Diocese;
  endereco: Endereco;
  setor: Setor;
  comunidades?: Comunidade[];
  observacao?: string;
  presbiteros?: Presbitero[];
}
