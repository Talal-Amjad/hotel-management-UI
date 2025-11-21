import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Room } from '../models/room.model';

@Injectable({
  providedIn: 'root'
})
export class RoomService {
  private apiUrl = `${environment.apiUrl}/rooms`;

  constructor(private http: HttpClient) {
    console.log('🔧 RoomService initialized');
    console.log('🌐 API URL:', this.apiUrl);
  }

  // GET ALL ROOMS
  getAllRooms(): Observable<Room[]> {
    console.log('📡 GET all rooms');
    return this.http.get<Room[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  // GET ROOM BY ID
  getRoomById(id: number): Observable<Room> {
    console.log('📡 GET room by ID:', id);
    return this.http.get<Room>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  // GET AVAILABLE ROOMS
  getAvailableRooms(): Observable<Room[]> {
    console.log('📡 GET available rooms');
    return this.http.get<Room[]>(`${this.apiUrl}/available`).pipe(
      catchError(this.handleError)
    );
  }

  // GET ROOMS BY STATUS
  getRoomsByStatus(status: string): Observable<Room[]> {
    console.log('📡 GET rooms by status:', status);
    return this.http.get<Room[]>(`${this.apiUrl}/status/${status}`).pipe(
      catchError(this.handleError)
    );
  }

  // GET ROOM BY ROOM NUMBER
  getRoomByNumber(roomNumber: string): Observable<Room> {
    console.log('📡 GET room by number:', roomNumber);
    return this.http.get<Room>(`${this.apiUrl}/number?roomNumber=${roomNumber}`).pipe(
      catchError(this.handleError)
    );
  }

  // CREATE ROOM
  createRoom(room: any): Observable<Room> {
    console.log('📡 POST create room:', room);
    return this.http.post<Room>(this.apiUrl, room).pipe(
      catchError(this.handleError)
    );
  }

  // UPDATE ROOM
  updateRoom(id: number, room: any): Observable<Room> {
    console.log('📡 PUT update room:', id, room);
    return this.http.put<Room>(`${this.apiUrl}/${id}`, room).pipe(
      catchError(this.handleError)
    );
  }

  // UPDATE ROOM STATUS
  updateRoomStatus(id: number, status: string): Observable<Room> {
    console.log('📡 PUT update room status:', id, status);
    return this.http.put<Room>(`${this.apiUrl}/${id}/status?status=${status}`, {}).pipe(
      catchError(this.handleError)
    );
  }

  // DELETE ROOM
  deleteRoom(id: number): Observable<any> {
    console.log('📡 DELETE room:', id);
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }).pipe(
      catchError(this.handleError)
    );
  }

  // ADD AMENITIES TO ROOM
  addAmenitiesToRoom(roomId: number, amenityIds: number[]): Observable<Room> {
    console.log('📡 POST add amenities to room:', roomId, amenityIds);
    return this.http.post<Room>(`${this.apiUrl}/${roomId}/amenities`, amenityIds).pipe(
      catchError(this.handleError)
    );
  }

  // REMOVE AMENITIES FROM ROOM
  removeAmenitiesFromRoom(roomId: number, amenityIds: number[]): Observable<Room> {
    console.log('📡 DELETE remove amenities from room:', roomId, amenityIds);
    return this.http.request<Room>('DELETE', `${this.apiUrl}/${roomId}/amenities`, {
      body: amenityIds
    }).pipe(
      catchError(this.handleError)
    );
  }

  // ERROR HANDLER
  private handleError(error: any) {
    let errorMessage = 'An error occurred';
    
    console.error('❌ Room Service Error:', error);
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      if (error.status === 404) {
        errorMessage = error.error?.message || 'Room not found';
      } else if (error.status === 409) {
        errorMessage = error.error?.message || 'Room already exists';
      } else if (error.status === 400) {
        errorMessage = error.error?.message || 'Invalid room data';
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