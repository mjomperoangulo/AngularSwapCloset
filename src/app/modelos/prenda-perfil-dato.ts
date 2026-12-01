import {PerfilDetalleDato} from "./perfil-detalle-dato";

export interface PrendaDetalleDato {
  id: number;
  estado: string;
  nombre: string;
  talla: string;
  marca: string;
  tipo: number;
  fechaPublicacion: string;
  fotos: FotoPrendaDato[];
  propietario: PerfilDetalleDato;
}

export interface FotoPrendaDato {
  id: number;
  url: string;
}
