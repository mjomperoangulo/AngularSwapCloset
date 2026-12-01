import {PerfilDetalleDato} from "./perfil-detalle-dato";

export interface PrendaDato {
  id: number;
  nombre: string;
  talla: string;
  marca: string;
  tipo: number;
  estado: string;
  fechaPublicacion: string;
}

export interface FotoPrendaDato {
  id: number;
  url: string;
}

