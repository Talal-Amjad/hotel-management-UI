export interface Guest {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  createdAt?: string;
  updatedAt?: string;
  bookings?: any[];
}