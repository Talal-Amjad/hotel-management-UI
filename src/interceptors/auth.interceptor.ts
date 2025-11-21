import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from '../app/services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Get token from auth service
    const token = this.authService.getToken();
    
    // Clone request and add authorization header if token exists
    let clonedRequest = req;
    
    if (token) {
      clonedRequest = req.clone({
        setHeaders: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('Request with token:', clonedRequest.url);
    } else {
      console.log('Request without token:', req.url);
    }

    // Handle response
    return next.handle(clonedRequest).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('HTTP Error:', error);
        
        // If 401 Unauthorized, logout and redirect to login
        if (error.status === 401) {
          console.log('Unauthorized! Redirecting to login...');
          // Clear auth state and navigate to login
          try {
            this.authService.logoutLocal();
          } catch (e) {
            // Fallback if something goes wrong
            localStorage.removeItem('currentUser');
          }
          this.router.navigate(['/login']);
        }
        
        return throwError(() => error);
      })
    );
  }
}