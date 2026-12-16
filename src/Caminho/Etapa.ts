import { ParteEtapaEnum } from "../Commons/Enums";

export default interface Etapa {
  id: number;
  descricao: string;
  parteEtapa: ParteEtapaEnum
}
