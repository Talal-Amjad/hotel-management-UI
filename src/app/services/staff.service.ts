import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Staff } from '../models/staff.model';

@Injectable({
  providedIn: 'root'
})
export class StaffService {
  private apiUrl = `${environment.apiUrl}/staff`;

  constructor(private http: HttpClient) {
    console.log('🔧 StaffService initialized');
    console.log('🌐 API URL:', this.apiUrl);
  }

  getAllStaff(): Observable<Staff[]> {
    console.log('📡 GET all staff');
    return this.http.get<Staff[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  getStaffById(id: number): Observable<Staff> {
    console.log('📡 GET staff by ID:', id);
    return this.http.get<Staff>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  getStaffByEmail(email: string): Observable<Staff> {
    console.log('📡 GET staff by email:', email);
    return this.http.get<Staff>(`${this.apiUrl}/email?email=${email}`).pipe(
      catchError(this.handleError)
    );
  }

  getStaffByRole(role: string): Observable<Staff[]> {
    console.log('📡 GET staff by role:', role);
    return this.http.get<Staff[]>(`${this.apiUrl}/role?role=${role}`).pipe(
      catchError(this.handleError)
    );
  }

  createStaff(staff: Staff): Observable<Staff> {
    console.log('📡 POST create staff:', staff);
    return this.http.post<Staff>(this.apiUrl, staff).pipe(
      catchError(this.handleError)
    );
  }

  updateStaff(id: number, staff: Staff): Observable<Staff> {
    console.log('📡 PUT update staff:', id, staff);
    return this.http.put<Staff>(`${this.apiUrl}/${id}`, staff).pipe(
      catchError(this.handleError)
    );
  }

  deleteStaff(id: number): Observable<any> {
    console.log('📡 DELETE staff:', id);
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any) {
    let errorMessage = 'An error occurred';
    console.error('❌ Staff Service Error:', error);
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      if (error.status === 404) {
        errorMessage = error.error?.message || 'Staff not found';
      } else if (error.status === 409) {
        errorMessage = error.error?.message || 'Staff already exists';
      } else if (error.status === 400) {
        errorMessage = error.error?.message || 'Invalid staff data';
      } else if (error.status === 401) {
        errorMessage = 'Unauthorized. Please login again.';
      } else if (error.status === 0) {
        errorMessage = 'Cannot connect to server.';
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