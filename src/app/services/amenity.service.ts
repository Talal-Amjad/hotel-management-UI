import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Amenity } from '../models/amenity.model';

@Injectable({
  providedIn: 'root'
})
export class AmenityService {
  private amenities: Amenity[] = [
    {
      id: 1,
      name: 'WiFi',
      description: 'High-speed wireless internet',
      icon: 'bi-wifi'
    },
    {
      id: 2,
      name: 'Air Conditioning',
      description: 'Climate control system',
      icon: 'bi-snow'
    },
    {
      id: 3,
      name: 'Mini Bar',
      description: 'In-room refreshments',
      icon: 'bi-cup-straw'
    },
    {
      id: 4,
      name: 'TV',
      description: 'Smart TV with cable channels',
      icon: 'bi-tv'
    },
    {
      id: 5,
      name: 'Safe',
      description: 'Personal safe deposit box',
      icon: 'bi-shield-lock'
    }
  ];

  private nextId = 6;

  constructor() { }

  getAllAmenities(): Observable<Amenity[]> {
    return of(this.amenities).pipe(delay(500));
  }

  getAmenityById(id: number): Observable<Amenity | undefined> {
    const amenity = this.amenities.find(a => a.id === id);
    return of(amenity).pipe(delay(500));
  }

  createAmenity(amenity: Amenity): Observable<Amenity> {
    const newAmenity = { ...amenity, id: this.nextId++ };
    this.amenities.push(newAmenity);
    return of(newAmenity).pipe(delay(500));
  }

  updateAmenity(id: number, amenity: Amenity): Observable<Amenity> {
    const index = this.amenities.findIndex(a => a.id === id);
    if (index !== -1) {
      this.amenities[index] = { ...amenity, id };
      return of(this.amenities[index]).pipe(delay(500));
    }
    return of(amenity).pipe(delay(500));
  }

  deleteAmenity(id: number): Observable<boolean> {
    const index = this.amenities.findIndex(a => a.id === id);
    if (index !== -1) {
      this.amenities.splice(index, 1);
      return of(true).pipe(delay(500));
    }
    return of(false).pipe(delay(500));
  }
}