import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { RoomType } from '../models/room-type.model';

@Injectable({
  providedIn: 'root'
})
export class RoomTypeService {
  private apiUrl = `${environment.apiUrl}/roomtypes`;

  constructor(private http: HttpClient) {
    console.log('🔧 RoomTypeService initialized');
    console.log('🌐 API URL:', this.apiUrl);
  }

  // GET ALL ROOM TYPES
  getAllRoomTypes(): Observable<RoomType[]> {
    console.log('📡 GET all room types');
    return this.http.get<RoomType[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  // GET ROOM TYPE BY ID
  getRoomTypeById(id: number): Observable<RoomType> {
    console.log('📡 GET room type by ID:', id);
    return this.http.get<RoomType>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  // GET ROOM TYPE BY NAME
  getRoomTypeByName(typeName: string): Observable<RoomType> {
    console.log('📡 GET room type by name:', typeName);
    return this.http.get<RoomType>(`${this.apiUrl}/name?typeName=${typeName}`).pipe(
      catchError(this.handleError)
    );
  }

  // CREATE ROOM TYPE
  createRoomType(roomType: RoomType): Observable<RoomType> {
    console.log('📡 POST create room type:', roomType);
    return this.http.post<RoomType>(this.apiUrl, roomType).pipe(
      catchError(this.handleError)
    );
  }

  // UPDATE ROOM TYPE
  updateRoomType(id: number, roomType: RoomType): Observable<RoomType> {
    console.log('📡 PUT update room type:', id, roomType);
    return this.http.put<RoomType>(`${this.apiUrl}/${id}`, roomType).pipe(
      catchError(this.handleError)
    );
  }

  // DELETE ROOM TYPE
  deleteRoomType(id: number): Observable<any> {
    console.log('📡 DELETE room type:', id);
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any) {
    let errorMessage = 'An error occurred';
    
    console.error('❌ RoomType Service Error:', error);
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      if (error.status === 404) {
        errorMessage = error.error?.message || 'Room type not found';
      } else if (error.status === 409) {
        errorMessage = error.error?.message || 'Room type already exists';
      } else if (error.status === 400) {
        errorMessage = error.error?.message || 'Invalid room type data';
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