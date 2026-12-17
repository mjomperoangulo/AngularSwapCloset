import {inject, Service} from '@angular/core';
import {BehaviorSubject, Observable, tap} from "rxjs";
import {LoginRequest, LoginResponse, Usuario} from "../modelos/usuario";
import {HttpClient} from "@angular/common/http";

@Service()
export class loginService {
  private http = inject(HttpClient);
  private usuarioDatos = new BehaviorSubject<Usuario | null>(null);
  usuarioDatos$: Observable<Usuario | null> = this.usuarioDatos.asObservable();

  constructor() {
    this.loadUserProfileOnStartup();
  }



  logout(): void {
    localStorage.removeItem('token');
    this.usuarioDatos.next(null);
  }

  hacerLogin(dto: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('/api/usuario/login', dto).pipe(
      tap(res => {
        localStorage.setItem('token', res.token);
        this.loadUserProfileOnStartup();
      })
    );
  }

  get isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  private loadUserProfileOnStartup(): void {
    const token = localStorage.getItem('token');
    if (token) {
      this.http.get<UsuarioDatos>('/api/usuario/me').subscribe({
        next: user => this.usuarioDatos.next(user),
        error: () => this.logout()
      });
    }
  }



}
