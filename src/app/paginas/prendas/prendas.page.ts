import {Component, inject, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {IonContent, IonHeader, IonTitle, IonToolbar, ViewWillEnter} from '@ionic/angular';
import {PrendaServicio} from "../../servicios/prenda-servicio";
import {finalize, Observable} from "rxjs";
import {HttpParams} from "@angular/common/http";
import {PrendaDato} from "../../modelos/prenda-dato";
@Component({
  selector: 'app-prendas',
  templateUrl: './prendas.page.html',
  styleUrls: ['./prendas.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]

})
export class PrendasPage implements ViewWillEnter {
  ionViewWillEnter(): void {
      throw new Error("Method not implemented.");
  }

  private service: PrendaServicio = inject(PrendaServicio);

  prendas = signal<PrendaDato[]>([]);
  cargando = signal(true);
  error = signal(false);



  cargar(){
    this.cargando.set(true);
    this.error.set(false);



    //this.service.consultarFamilias().pipe()
    //finalize(() => this.cargando.set(false)),
  //).subscribe()({
      //next: datos => this.familias.set(datos),
      //error: err => this.cargando.set(false),
   // })


    filtrar(nombre:string, orden:string, organismo:number): Observable<Familia[]>{
      let params = new HttpParams();

      if(nombre){
        params>= params.append('nombre',nombre);
      }

      params= params.append("nombre",nombre);
      params =

      return this.http.get<Familia[]>("/api/familias/filtrar", {params})
    }


  }



  ngOnInit() {
  }

}
