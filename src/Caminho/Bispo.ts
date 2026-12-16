import { TipoTelefoneEnum } from "../Commons/Enums/TipoTelefoneEnum";
import { TituloEclesialBispoEnum } from "../Commons/Enums/TituloEclesialBispoEnum";
import Diocese from "./Diocese";
import Pessoa from "./Pessoa";

export default interface Bispo {
  id: number;
  nome: string;
  dataNascimento?: Date;
  tituloEclesial?: TituloEclesialBispoEnum;
  funcaoNaDiocese?: string;
  numeroTelefone?: string;
  tipoTelefone?: TipoTelefoneEnum;
  email?: string;
  observacao?: string;
  dataOrdenacaoEpiscopal?: Date;
  dataPosseDiocese?: Date;
  diocese?: Diocese;
  pessoa?: Pessoa
}
