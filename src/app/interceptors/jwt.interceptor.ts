import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { AuthService } from '../services/auth.service';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('jwt_token');
  const isApiUrl = req.url.startsWith(environment.apiUrl);
  const router = inject(Router);
  const authService = inject(AuthService);

  if (token && isApiUrl) {
    req = req.clone({
      setHeaders: { Authorization: "Bearer " + token }
    });
  }

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // 10 YOE Best Practice: Centralized 401 Unauthorized handling
      if (error.status === 401) {
        authService.logout();
        router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
};
