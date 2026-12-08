import { FuncaoParoquialPresbiteroEnum } from "../Commons/Enums/FuncaoParoquialPresbiteroEnum";
import { TipoTelefoneEnum } from "../Commons/Enums/TipoTelefoneEnum";
import Paroquia from "./Paroquia";
import Pessoa from "./Pessoa";

export default interface Presbitero {
  id: number;
  nome: string;
  nomeConhecido?: string;
  dataNascimento?: Date;
  funcaoParoquial?: FuncaoParoquialPresbiteroEnum;
  paroquia?: Paroquia;
  numeroTelefone?: string;
  tipoTelefone?: TipoTelefoneEnum;
  email?: string;
  observacao?: string;
  pessoa?: Pessoa
}
