import {Observable} from 'rxjs';
import {HttpClient, HttpParams} from '@angular/common/http';

import {PaginaDato} from "../modelos/pagina-dato";
import {inject, Injectable} from "@angular/core";
import {PrendaDato} from "../modelos/prenda-dato";
import {AlertController} from "@ionic/angular";

@Injectable({
  providedIn: 'root'
})

export class PrendaServicio {

  private http = inject(HttpClient);



  //consultarFamilias():Observable<FamiliaDato[]>{

  //return this.http.get<FamiliaDato[]>('http:/api/familias')//



  buscarPrendas(talla:string): Observable<PaginaDato>{
    let params = new HttpParams();

    if(talla !== undefined){
      params = params.set("talla", talla);
    }

    if(talla){
      params =  params.set("talla", talla);
    }

    return this.http.get<PaginaDato>("/api/prendas", { params: params });
  }


  eliminarPublicaciones(id:number){
    return this.http.delete<void>("/api/prendas/"+id);
  }





  consultarPrendas(


    idCategoria?: number,
    talla?: string,
    estado?: string,
    idEstilo?: number,
    ciudad?: string,
    tipo?: number,
    pagina: number = 0
  ): Observable<PaginaDato> {
    let params = new HttpParams()
      .set('page', pagina)
      .set('size', 20);



    if (idCategoria) params = params.set('idCategoria', idCategoria);
    if (talla) params = params.set('talla', talla);
    if (estado) params = params.set('estado', estado);
    if (idEstilo) params = params.set('idEstilo', idEstilo);
    if (ciudad) params = params.set('ciudad', ciudad);
    if (tipo) params = params.set('tipo', tipo);

    return this.http.get<PaginaDato>(
      'http://localhost:8080/api/prendas',
      { params }
    );

  }






  crear(json:PrendaDato): Observable<any>{
    return this.http.post('http://localhost:8080/api/prendas', json)

  }

  //guardar(){
    //this.guardando.set(true);
   // this.service.crear(this.formulario);
    //next: datos => {
      //this.guardando.set(false);
      //this.modalAbierto.set(false);



    //},
    //error: (err) => {
      //this.
    //}









}
