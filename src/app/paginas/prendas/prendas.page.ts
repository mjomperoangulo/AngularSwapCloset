import {Component, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {IonContent, IonHeader, IonTitle, IonToolbar, ViewWillEnter} from '@ionic/angular';
import {PrendaServicio} from "../../services/prenda-servicio";
import {finalize} from "rxjs";

@Component({
  selector: 'app-prendas',
  templateUrl: './prendas.page.html',
  styleUrls: ['./prendas.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class PrendasPage implements ViewWillEnter {

  private service: PrendaServicio = inject(PrendaServicio);

  prendas = signal<PrendasDato[]>([]);
  cargando = signal(true);
  error = signal(false);



  cargar(){
    this.cargando.set(true);
    this.error.set(false);



    this.service.consultarFamilias().pipe()
    finalize(() => this.cargando.set(false)),
  ).subscribe()({
      next: datos => this.familias.set(datos),
      error: err => this.cargando.set(false),
    })





  }



  ngOnInit() {
  }

}
