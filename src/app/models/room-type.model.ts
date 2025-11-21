export interface RoomType {
  id?: number;
  typeName: string;
  description: string;
  basePrice: number;
  maxOccupancy: number;
  rooms?: any[];
}