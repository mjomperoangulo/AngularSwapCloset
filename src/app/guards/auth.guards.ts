import {loginService} from "../servicios/loginService";
import {Router} from "@angular/router";
import {inject} from "@angular/core";

export const authGuard: CanActivateFn= () => {


  const authService = inject(loginService);
  const router = inject(Router);

  if(authService.isAuthenticated()){
    return true;
  }else{
    return router.createUrlTree(['/auth/login']);
  }



};
