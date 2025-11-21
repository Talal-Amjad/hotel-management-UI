import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

// Response interfaces based on your backend
interface LoginResponse {
  token: string;
  type: string;
  id: number;
  username: string;
  email: string;
  roles: string[];
}

interface RegisterResponse {
  message: string;
}

interface User {
  id: number;
  username: string;
  email: string;
  roles: string[];
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;

  constructor(private http: HttpClient) {
    // Load user from localStorage on service initialization
    const storedUser = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<User | null>(
      storedUser ? JSON.parse(storedUser) : null
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  // Get current user value
  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  // Register (Signup)
  register(username: string, email: string, password: string): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(`${this.apiUrl}/register`, {
      username,
      email,
      password
    }).pipe(
      catchError(this.handleError)
    );
  }

  // Login (Signin)
  login(username: string, password: string): Observable<User> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, {
      username,
      password
    }).pipe(
      map(response => {
        // Create user object
        const user: User = {
          id: response.id,
          username: response.username,
          email: response.email,
          roles: response.roles,
          token: response.token
        };

        // Store user in localStorage
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // Update current user
        this.currentUserSubject.next(user);
        
        console.log('Login successful:', user);
        return user;
      }),
      catchError(this.handleError)
    );
  }

  // Logout
  logout(): Observable<any> {
    const token = this.getToken();
    
    if (!token) {
      // If no token, just clear local data
      this.clearLocalData();
      return new Observable(observer => {
        observer.next({ message: 'Logged out locally' });
        observer.complete();
      });
    }

    return this.http.post(`${this.apiUrl}/logout`, {}).pipe(
      map(response => {
        this.clearLocalData();
        return response;
      }),
      catchError(error => {
        // Even if API fails, clear local data
        this.clearLocalData();
        return throwError(() => error);
      })
    );
  }

  // Get user profile
  getProfile(): Observable<any> {
    return this.http.get(`${this.apiUrl}/profile`).pipe(
      catchError(this.handleError)
    );
  }

  // Check if user is logged in
  isLoggedIn(): boolean {
    return this.currentUserValue !== null && this.getToken() !== null;
  }

  // Get token
  getToken(): string | null {
    const user = this.currentUserValue;
    return user ? user.token : null;
  }

  // Clear local data
  private clearLocalData(): void {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    console.log('User logged out, local data cleared');
  }

  // Clear local data synchronously (public helper for interceptors)
  public logoutLocal(): void {
    this.clearLocalData();
  }

  // Error handler
  private handleError(error: any) {
    let errorMessage = 'An error occurred';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = error.error.message;
    } else if (error.error && error.error.message) {
      // Backend error with message
      errorMessage = error.error.message;
    } else if (error.status === 401) {
      errorMessage = 'Invalid username or password';
    } else if (error.status === 409) {
      errorMessage = 'Username or email already exists';
    } else if (error.status === 0) {
      errorMessage = 'Cannot connect to server. Please check if backend is running.';
    } else {
      errorMessage = `Error: ${error.message}`;
    }
    
    console.error('Auth Service Error:', error);
    return throwError(() => new Error(errorMessage));
  }
}