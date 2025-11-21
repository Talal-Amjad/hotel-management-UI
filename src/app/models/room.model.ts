export interface Room {
  id?: number;
  roomNumber: string;
  status: 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE' | 'RESERVED';
  roomType?: {
    id: number;
    typeName: string;
    description?: string;
    basePrice: number;
    maxOccupancy: number;
  };
  amenities?: {
    id: number;
    amenityName: string;
    description?: string;
  }[];
}