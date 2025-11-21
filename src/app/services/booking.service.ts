import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Booking } from '../models/booking.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private apiUrl = `${environment.apiUrl}/bookings`;

  constructor(private http: HttpClient) {
    console.log('🔧 BookingService initialized');
    console.log('🌐 API URL:', this.apiUrl);
  }

  // GET ALL BOOKINGS
  getAllBookings(): Observable<Booking[]> {
    console.log('📡 GET all bookings');
    return this.http.get<Booking[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  // GET BOOKING BY ID
  getBookingById(id: number): Observable<Booking> {
    console.log('📡 GET booking by ID:', id);
    return this.http.get<Booking>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  // GET BOOKINGS BY GUEST
  getBookingsByGuest(guestId: number): Observable<Booking[]> {
    console.log('📡 GET bookings by guest:', guestId);
    return this.http.get<Booking[]>(`${this.apiUrl}/guest/${guestId}`).pipe(
      catchError(this.handleError)
    );
  }

  // GET BOOKINGS BY ROOM
  getBookingsByRoom(roomId: number): Observable<Booking[]> {
    console.log('📡 GET bookings by room:', roomId);
    return this.http.get<Booking[]>(`${this.apiUrl}/room/${roomId}`).pipe(
      catchError(this.handleError)
    );
  }

  // GET BOOKINGS BY STATUS
  getBookingsByStatus(status: string): Observable<Booking[]> {
    console.log('📡 GET bookings by status:', status);
    return this.http.get<Booking[]>(`${this.apiUrl}/status/${status}`).pipe(
      catchError(this.handleError)
    );
  }

  // CHECK ROOM AVAILABILITY
  checkRoomAvailability(roomId: number, checkInDate: string, checkOutDate: string): Observable<boolean> {
    console.log('📡 CHECK room availability:', roomId, checkInDate, checkOutDate);
    return this.http.get<boolean>(
      `${this.apiUrl}/availability?roomId=${roomId}&checkInDate=${checkInDate}&checkOutDate=${checkOutDate}`
    ).pipe(
      catchError(this.handleError)
    );
  }

  // GET BOOKINGS BETWEEN DATES
  getBookingsBetweenDates(startDate: string, endDate: string): Observable<Booking[]> {
    console.log('📡 GET bookings between dates:', startDate, endDate);
    return this.http.get<Booking[]>(
      `${this.apiUrl}/dates?startDate=${startDate}&endDate=${endDate}`
    ).pipe(
      catchError(this.handleError)
    );
  }

  // CREATE BOOKING
  createBooking(booking: any): Observable<Booking> {
    console.log('📡 POST create booking:', booking);
    return this.http.post<Booking>(this.apiUrl, booking).pipe(
      catchError(this.handleError)
    );
  }

  // UPDATE BOOKING
  updateBooking(id: number, booking: any): Observable<Booking> {
    console.log('📡 PUT update booking:', id, booking);
    return this.http.put<Booking>(`${this.apiUrl}/${id}`, booking).pipe(
      catchError(this.handleError)
    );
  }

  // UPDATE BOOKING STATUS
  updateBookingStatus(id: number, status: string): Observable<Booking> {
    console.log('📡 PUT update booking status:', id, status);
    return this.http.put<Booking>(`${this.apiUrl}/${id}/status?status=${status}`, {}).pipe(
      catchError(this.handleError)
    );
  }

  // DELETE BOOKING
  deleteBooking(id: number): Observable<any> {
    console.log('📡 DELETE booking:', id);
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }).pipe(
      catchError(this.handleError)
    );
  }

  // ERROR HANDLER
  private handleError(error: any) {
    let errorMessage = 'An error occurred';
    
    console.error('❌ Booking Service Error:', error);
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      if (error.status === 404) {
        errorMessage = error.error?.message || 'Booking not found';
      } else if (error.status === 409) {
        errorMessage = error.error?.message || 'Booking conflict';
      } else if (error.status === 400) {
        errorMessage = error.error?.message || 'Invalid booking data';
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