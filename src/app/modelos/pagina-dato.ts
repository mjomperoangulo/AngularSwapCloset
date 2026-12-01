import {PrendaDato} from './prenda-dato';

export interface PaginaDato {
  content: PrendaDato[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}
