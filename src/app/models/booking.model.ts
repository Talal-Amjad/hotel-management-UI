export interface Booking {
  id?: number;
  checkInDate: string;
  checkOutDate: string;
  totalAmount: number;
  status: 'PENDING' | 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED';
  guest?: {
    id: number;
    firstName: string;
    lastName: string;
    email?: string;
  };
  room?: {
    id: number;
    roomNumber: string;
    roomType?: {
      typeName: string;
      basePrice: number;
    };
  };
  createdAt?: string;
  updatedAt?: string;
}