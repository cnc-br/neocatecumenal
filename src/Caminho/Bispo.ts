import { TituloEclesialBispoEnum } from "../Commons/Enums/TituloEclesialBispoEnum";

export default interface Bispo {
  id: number;
  nome: string;
  dataNascimento?: Date;
  tituloEclesial: TituloEclesialBispoEnum;
  funcaoNaDiocese?: string;
  numeroTelefone?: string;
  tipoTelefone?: string;
  email?: string;
  observacao?: string;
  dataOrdenacaoEpiscopal?: Date;
  dataPosseDiocese?: Date;
}
