import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Amenity } from '../models/amenity.model';

@Injectable({
  providedIn: 'root'
})
export class AmenityService {
  private apiUrl = `${environment.apiUrl}/amenities`;

  constructor(private http: HttpClient) {
    console.log('🔧 AmenityService initialized');
    console.log('🌐 API URL:', this.apiUrl);
  }

  // GET ALL AMENITIES
  getAllAmenities(): Observable<Amenity[]> {
    console.log('📡 GET all amenities');
    return this.http.get<Amenity[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  // GET AMENITY BY ID
  getAmenityById(id: number): Observable<Amenity> {
    console.log('📡 GET amenity by ID:', id);
    return this.http.get<Amenity>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  // GET AMENITY BY NAME
  getAmenityByName(amenityName: string): Observable<Amenity> {
    console.log('📡 GET amenity by name:', amenityName);
    return this.http.get<Amenity>(`${this.apiUrl}/name?amenityName=${amenityName}`).pipe(
      catchError(this.handleError)
    );
  }

  // CREATE AMENITY
  createAmenity(amenity: Amenity): Observable<Amenity> {
    console.log('📡 POST create amenity:', amenity);
    return this.http.post<Amenity>(this.apiUrl, amenity).pipe(
      catchError(this.handleError)
    );
  }

  // UPDATE AMENITY
  updateAmenity(id: number, amenity: Amenity): Observable<Amenity> {
    console.log('📡 PUT update amenity:', id, amenity);
    return this.http.put<Amenity>(`${this.apiUrl}/${id}`, amenity).pipe(
      catchError(this.handleError)
    );
  }

  // DELETE AMENITY
  deleteAmenity(id: number): Observable<any> {
    console.log('📡 DELETE amenity:', id);
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }).pipe(
      catchError(this.handleError)
    );
  }

  // ERROR HANDLER
  private handleError(error: any) {
    let errorMessage = 'An error occurred';
    
    console.error('❌ Amenity Service Error:', error);
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      if (error.status === 404) {
        errorMessage = error.error?.message || 'Amenity not found';
      } else if (error.status === 409) {
        errorMessage = error.error?.message || 'Amenity already exists';
      } else if (error.status === 400) {
        errorMessage = error.error?.message || 'Invalid amenity data';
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