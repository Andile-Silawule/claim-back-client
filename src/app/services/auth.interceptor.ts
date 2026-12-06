
import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';

import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  const token = authService.getToken();

  let authRequest = req;

  // Attach the JWT to outgoing requests.
  if (token) {
    authRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  // Handle errors returned by the backend.
  return next(authRequest).pipe(

    catchError((error: HttpErrorResponse) => {

      const isAuthRequest =
        req.url.includes('/api/Auth/login') ||
        req.url.includes('/api/Auth/register');

      if (error.status === 401 && !isAuthRequest) {

        authService.logout();

        router.navigate(['/login']);
      }

      return throwError(() => error);
    })

  );
};
