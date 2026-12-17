import {Component, inject, OnInit} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {IonContent, IonInput, IonButton, IonRouterLink, ViewWillEnter} from '@ionic/angular';
import {LoginRequest, Usuario} from "../../modelos/usuario";
import {loginService} from "../../servicios/loginService";
import {BehaviorSubject, Observable} from "rxjs";
@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonContent, IonButton, RouterLink, IonRouterLink, IonInput],
})



export class LoginPage implements ViewWillEnter {

  private usuario = new BehaviorSubject<Usuario | null>(null);
  usuario$: Observable<Usuario | null> = this.usuario.asObservable();

  loginServicio: loginService = inject(loginService);
  router: Router = inject(Router);



  ionViewWillEnter(): void {
      throw new Error("Method not implemented.");
  }

  loginForm: LoginRequest = {
    "nombre": '',
    "password": '',
  };

  login(){
    this.loginServicio.hacerLogin(this.loginForm).subscribe({
      next: data => {
        console.log(data.token);
        localStorage.setItem("token", data.token);
        this.router.navigate(['/app/especies']);
      },
      error: error => {
        console.log(error);
      }
    })
  }

















}
