export type rol = 'Admin' | 'Moderador' | 'Usuario';
export interface Usuario{
  id:number;
  nombre:String;
  Rol:rol;

}



export interface LoginRequest {
  nombre: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}
