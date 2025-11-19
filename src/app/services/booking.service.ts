import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Booking } from '../models/booking.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private bookings: Booking[] = [
    {
      id: 1,
      guestId: 1,
      guestName: 'John Doe',
      roomId: 2,
      roomNumber: '102',
      checkInDate: '2024-06-01',
      checkOutDate: '2024-06-05',
      numberOfGuests: 2,
      totalAmount: 599.96,
      status: 'CONFIRMED',
      specialRequests: 'Late check-in',
      createdAt: '2024-05-20'
    },
    {
      id: 2,
      guestId: 2,
      guestName: 'Jane Smith',
      roomId: 3,
      roomNumber: '201',
      checkInDate: '2024-06-10',
      checkOutDate: '2024-06-15',
      numberOfGuests: 3,
      totalAmount: 1499.95,
      status: 'PENDING',
      createdAt: '2024-05-22'
    },
    {
      id: 3,
      guestId: 3,
      guestName: 'Michael Johnson',
      roomId: 1,
      roomNumber: '101',
      checkInDate: '2024-05-25',
      checkOutDate: '2024-05-28',
      numberOfGuests: 1,
      totalAmount: 299.97,
      status: 'CHECKED_OUT',
      createdAt: '2024-05-15'
    },
    {
      id: 4,
      guestId: 4,
      guestName: 'Emily Brown',
      roomId: 5,
      roomNumber: '301',
      checkInDate: '2024-06-20',
      checkOutDate: '2024-06-25',
      numberOfGuests: 2,
      totalAmount: 2999.95,
      status: 'CONFIRMED',
      specialRequests: 'Airport pickup required',
      createdAt: '2024-05-25'
    },
    {
      id: 5,
      guestId: 5,
      guestName: 'David Wilson',
      roomId: 4,
      roomNumber: '202',
      checkInDate: '2024-05-30',
      checkOutDate: '2024-06-02',
      numberOfGuests: 1,
      totalAmount: 299.97,
      status: 'CANCELLED',
      createdAt: '2024-05-18'
    }
  ];

  private nextId = 6;

  constructor() { }

  getAllBookings(): Observable<Booking[]> {
    return of(this.bookings).pipe(delay(500));
  }

  getBookingById(id: number): Observable<Booking | undefined> {
    const booking = this.bookings.find(b => b.id === id);
    return of(booking).pipe(delay(500));
  }

  createBooking(booking: Booking): Observable<Booking> {
    const newBooking = { ...booking, id: this.nextId++, createdAt: new Date().toISOString() };
    this.bookings.push(newBooking);
    return of(newBooking).pipe(delay(500));
  }

  updateBooking(id: number, booking: Booking): Observable<Booking> {
    const index = this.bookings.findIndex(b => b.id === id);
    if (index !== -1) {
      this.bookings[index] = { ...booking, id };
      return of(this.bookings[index]).pipe(delay(500));
    }
    return of(booking).pipe(delay(500));
  }

  deleteBooking(id: number): Observable<boolean> {
    const index = this.bookings.findIndex(b => b.id === id);
    if (index !== -1) {
      this.bookings.splice(index, 1);
      return of(true).pipe(delay(500));
    }
    return of(false).pipe(delay(500));
  }
}