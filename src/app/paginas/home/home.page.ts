import {Component, inject, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  AlertController,
  IonAvatar,
  IonButton,
  IonButtons,
  IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle,
  IonContent,
  IonHeader,
  IonIcon, IonImg, IonModal,
  IonSearchbar,
  IonTitle,
  IonToolbar, ViewWillEnter
} from '@ionic/angular';
import {TarjetasHomeComponent} from "../../componentes/tarjetas-home/tarjetas-home.component";
import {addIcons} from "ionicons";
import {batteryFull, cellular, notificationsOutline, wifi} from "ionicons/icons";
import {RouterLink} from "@angular/router";
import {Devolucion} from "../../modelos/devolucion";
import {PaginaDato} from "../../modelos/pagina-dato";
import {PrendaServicio} from "../../servicios/prenda-servicio";
import {PrendaDato} from "../../modelos/prenda-dato";


@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [IonContent, CommonModule, FormsModule, TarjetasHomeComponent, IonButton, IonIcon, IonModal, IonSearchbar, IonAvatar, RouterLink, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonCardSubtitle, IonTitle, IonImg]
})
export class HomePage implements ViewWillEnter {

    publicaciones = signal<PrendaDato[]>([]);
    prendaService : PrendaServicio = inject(PrendaServicio);
    private alertCtrl = inject(AlertController);





  constructor() {
    addIcons({
      'notifications-outline': notificationsOutline,
      cellular,
      wifi,
      batteryFull
    });
  }

  ionViewWillEnter(): void {
       this.cargarPublicaciones("");
  }

  cargarPublicaciones(talla: string) {
    this.prendaService.buscarPrendas(talla).subscribe({
      next: data => {

        if(data.content){
          this.publicaciones.set(data.content);
        }
        console.log(this.publicaciones);
        console.log(data);
      },
      error: err => {
        console.log(err);
      }
    })
  }

  eliminarPublicaciones(id: number) {
      this.prendaService.eliminarPublicaciones(id).subscribe({
        next: data => {
          console.log("Se ha eliminado");
          this.cargarPublicaciones("");
        },
        error: err => {
          console.log(err);
        }
      })
  }

  async confirmarBorrado(p: PrendaDato): Promise<void> {
    const alerta = await this.alertCtrl.create({
      header: `¿Borrar ${p.nombre}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Borrar', role: 'destructive', handler: () => this.eliminarPublicaciones(p.id) },
      ],
    });
    await alerta.present();
  }
















  // proximasDevoluciones: Devolucion[] = [
  //   {
  //     nombre: 'Zapatos Vans',
  //     propietario: 'Juan Lopez',
  //     dias: 2,
  //     imagen: 'assets/img/vans.jpg'
  //   },
  //   {
  //     nombre: 'Sudadera canina',
  //     propietario: 'Fabiana Sevillana',
  //     dias: 10,
  //     imagen: 'assets/img/sudadera.jpg'
  //   },
  //   {
  //     nombre: 'Pantalon Cargo',
  //     propietario: 'Fernan Torres',
  //     dias: 7,
  //     imagen: 'assets/img/pantalon.jpg'
  //   }
  // ];
  mostrarDevoluciones: boolean = false;

  abrirDevoluciones() {
    this.mostrarDevoluciones = true;
  }

  cerrarDevoluciones() {
    this.mostrarDevoluciones = false;
  }



}
