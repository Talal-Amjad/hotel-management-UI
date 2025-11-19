import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { RoomType } from '../models/room-type.model';

@Injectable({
  providedIn: 'root'
})
export class RoomTypeService {
  private roomTypes: RoomType[] = [
    {
      id: 1,
      typeName: 'Standard Single',
      description: 'Comfortable single room with basic amenities',
      basePrice: 99.99,
      capacity: 1,
      createdAt: '2024-01-01'
    },
    {
      id: 2,
      typeName: 'Deluxe Double',
      description: 'Spacious double room with premium amenities',
      basePrice: 149.99,
      capacity: 2,
      createdAt: '2024-01-01'
    },
    {
      id: 3,
      typeName: 'Executive Suite',
      description: 'Luxurious suite with separate living area',
      basePrice: 299.99,
      capacity: 3,
      createdAt: '2024-01-01'
    },
    {
      id: 4,
      typeName: 'Presidential Suite',
      description: 'Ultimate luxury with panoramic views',
      basePrice: 599.99,
      capacity: 4,
      createdAt: '2024-01-01'
    },
    {
      id: 5,
      typeName: 'Family Room',
      description: 'Large room perfect for families',
      basePrice: 199.99,
      capacity: 4,
      createdAt: '2024-01-01'
    }
  ];

  private nextId = 6;

  constructor() { }

  getAllRoomTypes(): Observable<RoomType[]> {
    return of(this.roomTypes).pipe(delay(500));
  }

  getRoomTypeById(id: number): Observable<RoomType | undefined> {
    const roomType = this.roomTypes.find(rt => rt.id === id);
    return of(roomType).pipe(delay(500));
  }

  createRoomType(roomType: RoomType): Observable<RoomType> {
    const newRoomType = { ...roomType, id: this.nextId++, createdAt: new Date().toISOString() };
    this.roomTypes.push(newRoomType);
    return of(newRoomType).pipe(delay(500));
  }

  updateRoomType(id: number, roomType: RoomType): Observable<RoomType> {
    const index = this.roomTypes.findIndex(rt => rt.id === id);
    if (index !== -1) {
      this.roomTypes[index] = { ...roomType, id };
      return of(this.roomTypes[index]).pipe(delay(500));
    }
    return of(roomType).pipe(delay(500));
  }

  deleteRoomType(id: number): Observable<boolean> {
    const index = this.roomTypes.findIndex(rt => rt.id === id);
    if (index !== -1) {
      this.roomTypes.splice(index, 1);
      return of(true).pipe(delay(500));
    }
    return of(false).pipe(delay(500));
  }
}