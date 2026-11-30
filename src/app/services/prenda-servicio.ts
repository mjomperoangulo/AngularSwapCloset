import {Injectable, inject, Service} from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Service()
export class PrendaServicio {

private http = inject(HttpClient);


  //consultarFamilias():Observable<FamiliaDato[]>{

    //return this.http.get<FamiliaDato[]>('http:/api/familias')


  //}
}
