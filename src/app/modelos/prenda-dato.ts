import {PerfilDetalleDato} from "./perfil-detalle-dato";

export interface RespuestaApi {
  content:PrendaDato[];
}


export interface PrendaDato {
  id: number;
  nombre: string;
  talla: string;
  marca: string;
  tipo: number;
  estado: string;
  fechaPublicacion: string;
  fotos: FotoPrendaDato[];
}

export interface FotoPrendaDato {
  id: number;
  url: string;
}

