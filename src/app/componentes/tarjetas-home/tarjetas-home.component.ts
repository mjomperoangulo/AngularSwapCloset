import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle, IonContent, IonIcon,
  IonSearchbar
} from '@ionic/angular';
import {addIcons} from "ionicons";
import {pencil} from "ionicons/icons";

@Component({
  selector: 'app-tarjetas-home',
  templateUrl: './tarjetas-home.component.html',
  styleUrls: ['./tarjetas-home.component.scss'],
  standalone: true,
  imports: [IonCard, IonCardHeader, IonCardTitle, IonButton, RouterLink, IonContent, IonIcon],
})
export class TarjetasHomeComponent {



  constructor() {
    addIcons({
      pencil
    });
  }

}
