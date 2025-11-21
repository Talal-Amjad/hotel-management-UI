import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Guest } from '../models/guest.model';

@Injectable({
  providedIn: 'root'
})
export class GuestService {
  private apiUrl = `${environment.apiUrl}/guests`;

  constructor(private http: HttpClient) {
    console.log('🔧 GuestService initialized');
    console.log('🌐 API URL:', this.apiUrl);
  }

  // GET ALL GUESTS
  getAllGuests(): Observable<Guest[]> {
    console.log('📡 GET all guests');
    return this.http.get<Guest[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  // GET GUEST BY ID
  getGuestById(id: number): Observable<Guest> {
    console.log('📡 GET guest by ID:', id);
    return this.http.get<Guest>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  // GET GUEST BY EMAIL
  getGuestByEmail(email: string): Observable<Guest> {
    console.log('📡 GET guest by email:', email);
    return this.http.get<Guest>(`${this.apiUrl}/email?email=${email}`).pipe(
      catchError(this.handleError)
    );
  }

  // CREATE GUEST
  createGuest(guest: Guest): Observable<Guest> {
    console.log('📡 POST create guest:', guest);
    return this.http.post<Guest>(this.apiUrl, guest).pipe(
      catchError(this.handleError)
    );
  }

  // UPDATE GUEST
  updateGuest(id: number, guest: Guest): Observable<Guest> {
    console.log('📡 PUT update guest:', id, guest);
    return this.http.put<Guest>(`${this.apiUrl}/${id}`, guest).pipe(
      catchError(this.handleError)
    );
  }

  // DELETE GUEST
  deleteGuest(id: number): Observable<any> {
    console.log('📡 DELETE guest:', id);
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }).pipe(
      catchError(this.handleError)
    );
  }

  // ERROR HANDLER
  private handleError(error: any) {
    let errorMessage = 'An error occurred';
    
    console.error('❌ Guest Service Error:', error);
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      if (error.status === 404) {
        errorMessage = error.error?.message || 'Guest not found';
      } else if (error.status === 409) {
        errorMessage = error.error?.message || 'Guest already exists with this email';
      } else if (error.status === 400) {
        errorMessage = error.error?.message || 'Invalid guest data';
      } else if (error.status === 401) {
        errorMessage = 'Unauthorized. Please login again.';
      } else if (error.status === 0) {
        errorMessage = 'Cannot connect to server. Please check if backend is running.';
      } else if (error.error && typeof error.error === 'string') {
        errorMessage = error.error;
      } else if (error.error?.message) {
        errorMessage = error.error.message;
      } else {
        errorMessage = `Error: ${error.message}`;
      }
    }
    
    return throwError(() => new Error(errorMessage));
  }
}