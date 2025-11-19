export interface Booking {
  id?: number;
  guestId: number;
  guestName?: string;
  roomId: number;
  roomNumber?: string;
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  totalAmount: number;
  status: 'PENDING' | 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED';
  specialRequests?: string;
  createdAt?: string;
}