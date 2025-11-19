import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Room } from '../models/room.model';

@Injectable({
  providedIn: 'root'
})
export class RoomService {
  private rooms: Room[] = [
    {
      id: 1,
      roomNumber: '101',
      roomTypeId: 1,
      roomTypeName: 'Standard Single',
      floor: 1,
      status: 'AVAILABLE'
    },
    {
      id: 2,
      roomNumber: '102',
      roomTypeId: 2,
      roomTypeName: 'Deluxe Double',
      floor: 1,
      status: 'OCCUPIED'
    },
    {
      id: 3,
      roomNumber: '201',
      roomTypeId: 3,
      roomTypeName: 'Executive Suite',
      floor: 2,
      status: 'AVAILABLE'
    },
    {
      id: 4,
      roomNumber: '202',
      roomTypeId: 1,
      roomTypeName: 'Standard Single',
      floor: 2,
      status: 'MAINTENANCE'
    },
    {
      id: 5,
      roomNumber: '301',
      roomTypeId: 4,
      roomTypeName: 'Presidential Suite',
      floor: 3,
      status: 'RESERVED'
    }
  ];

  private nextId = 6;

  constructor() { }

  getAllRooms(): Observable<Room[]> {
    return of(this.rooms).pipe(delay(500));
  }

  getRoomById(id: number): Observable<Room | undefined> {
    const room = this.rooms.find(r => r.id === id);
    return of(room).pipe(delay(500));
  }

  createRoom(room: Room): Observable<Room> {
    const newRoom = { ...room, id: this.nextId++ };
    this.rooms.push(newRoom);
    return of(newRoom).pipe(delay(500));
  }

  updateRoom(id: number, room: Room): Observable<Room> {
    const index = this.rooms.findIndex(r => r.id === id);
    if (index !== -1) {
      this.rooms[index] = { ...room, id };
      return of(this.rooms[index]).pipe(delay(500));
    }
    return of(room).pipe(delay(500));
  }

  deleteRoom(id: number): Observable<boolean> {
    const index = this.rooms.findIndex(r => r.id === id);
    if (index !== -1) {
      this.rooms.splice(index, 1);
      return of(true).pipe(delay(500));
    }
    return of(false).pipe(delay(500));
  }
}