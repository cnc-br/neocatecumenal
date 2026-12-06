import Diocese from "./Diocese";
import Paroquia from "./Paroquia";

export type TipoPessoaVisitante = "PADRE" | "BISPO";

export default interface PessoaVisitante {
  id: number;
  nome: string;
  descricao: string;
  tipo: TipoPessoaVisitante;
  ativo: boolean;
  paroquia?: Paroquia;
  diocese?: Diocese;
}
