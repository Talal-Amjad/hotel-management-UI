export interface Staff {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: 'MANAGER' | 'RECEPTIONIST' | 'HOUSEKEEPING' | 'MAINTENANCE' | 'ADMIN';
  department: string;
  joinDate: string;
  salary: number;
  status: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE';
}