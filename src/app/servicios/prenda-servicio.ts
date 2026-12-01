import {Observable} from 'rxjs';
import { HttpClient } from '@angular/common/http';

import {PaginaDato} from "../modelos/pagina-dato";
import {inject, Injectable} from "@angular/core";


@Injectable({
  providedIn: 'root'
})

export class PrendaServicio {

  private http = inject(HttpClient);


  //consultarFamilias():Observable<FamiliaDato[]>{

  //return this.http.get<FamiliaDato[]>('http:/api/familias')//

  consultarPrendas(


    idCategoria?: number,
    talla?: string,
    estado?: string,
    idEstilo?: number,
    ciudad?: string,
    tipo?: number
  ): Observable<PaginaDato> {

  }
}
