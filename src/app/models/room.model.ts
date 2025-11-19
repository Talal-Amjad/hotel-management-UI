import { Amenity } from './amenity.model';

export interface Room {
  id?: number;
  roomNumber: string;
  roomTypeId: number;
  roomTypeName?: string;
  floor: number;
  status: 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE' | 'RESERVED';
  amenities?: Amenity[];
}