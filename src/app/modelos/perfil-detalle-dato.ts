import {EstilosDato} from "./estilos-dato";
import { PrendaDetalleDato } from "./prenda-perfil-dato";

export interface PerfilDetalleDato {
  id: number;
  nombre: string;
  apellido1: string;
  apellido2: string;
  ciudad: string;
  reputacion: number;
  Talla: string;
  estilos: EstilosDato[];
  prendas: PrendaDetalleDato[];
}
