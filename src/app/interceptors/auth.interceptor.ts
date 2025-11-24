// src/app/interceptors/auth.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const user = localStorage.getItem('user');
  if (user) {
    try {
      const parsedUser = JSON.parse(user);
      if (parsedUser && parsedUser.token) {
        const clonedReq = req.clone({
          headers: req.headers.set('Authorization', `Bearer ${parsedUser.token}`)
        });
        return next(clonedReq);
      }
    } catch (e) {
      console.warn('Error al parsear usuario en localStorage');
    }
  }
  return next(req);
};