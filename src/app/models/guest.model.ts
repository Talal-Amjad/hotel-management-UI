export interface Guest {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  passportNumber?: string;
  dateOfBirth: string;
  createdAt?: string;
}