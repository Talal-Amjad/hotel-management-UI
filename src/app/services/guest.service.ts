import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Guest } from '../models/guest.model';

@Injectable({
  providedIn: 'root'
})
export class GuestService {
  private guests: Guest[] = [
    {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1234567890',
      address: '123 Main St',
      city: 'New York',
      country: 'USA',
      passportNumber: 'AB123456',
      dateOfBirth: '1990-05-15',
      createdAt: '2024-01-15'
    },
    {
      id: 2,
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@example.com',
      phone: '+1234567891',
      address: '456 Oak Ave',
      city: 'Los Angeles',
      country: 'USA',
      passportNumber: 'CD789012',
      dateOfBirth: '1985-08-22',
      createdAt: '2024-01-16'
    },
    {
      id: 3,
      firstName: 'Michael',
      lastName: 'Johnson',
      email: 'michael.j@example.com',
      phone: '+1234567892',
      address: '789 Pine Rd',
      city: 'Chicago',
      country: 'USA',
      passportNumber: 'EF345678',
      dateOfBirth: '1992-03-10',
      createdAt: '2024-01-17'
    },
    {
      id: 4,
      firstName: 'Emily',
      lastName: 'Brown',
      email: 'emily.b@example.com',
      phone: '+1234567893',
      address: '321 Elm St',
      city: 'Houston',
      country: 'USA',
      passportNumber: 'GH901234',
      dateOfBirth: '1988-11-30',
      createdAt: '2024-01-18'
    },
    {
      id: 5,
      firstName: 'David',
      lastName: 'Wilson',
      email: 'david.w@example.com',
      phone: '+1234567894',
      address: '654 Maple Dr',
      city: 'Phoenix',
      country: 'USA',
      passportNumber: 'IJ567890',
      dateOfBirth: '1995-07-25',
      createdAt: '2024-01-19'
    }
  ];

  private nextId = 6;

  constructor() { }

  getAllGuests(): Observable<Guest[]> {
    return of(this.guests).pipe(delay(500));
  }

  getGuestById(id: number): Observable<Guest | undefined> {
    const guest = this.guests.find(g => g.id === id);
    return of(guest).pipe(delay(500));
  }

  createGuest(guest: Guest): Observable<Guest> {
    const newGuest = { ...guest, id: this.nextId++, createdAt: new Date().toISOString() };
    this.guests.push(newGuest);
    return of(newGuest).pipe(delay(500));
  }

  updateGuest(id: number, guest: Guest): Observable<Guest> {
    const index = this.guests.findIndex(g => g.id === id);
    if (index !== -1) {
      this.guests[index] = { ...guest, id };
      return of(this.guests[index]).pipe(delay(500));
    }
    return of(guest).pipe(delay(500));
  }

  deleteGuest(id: number): Observable<boolean> {
    const index = this.guests.findIndex(g => g.id === id);
    if (index !== -1) {
      this.guests.splice(index, 1);
      return of(true).pipe(delay(500));
    }
    return of(false).pipe(delay(500));
  }
}