import { FuncaoParoquialPresbiteroEnum } from "../Commons/Enums/FuncaoParoquialPresbiteroEnum";
import Paroquia from "./Paroquia";

export default interface Presbitero {
  id: number;
  nome: string;
  nomeConhecido: string;
  dataNascimento?: Date;
  funcaoParoquial: FuncaoParoquialPresbiteroEnum;
  paroquia: Paroquia;
  numeroTelefone?: string;
  tipoTelefone?: string;
  email?: string;
  observacao?: string;
}
