export interface HousekeepingTask {
  id?: number;
  taskDate: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  description: string;
  room?: {
    id: number;
    roomNumber: string;
    roomType?: {
      typeName: string;
    };
  };
  staff?: {
    id: number;
    firstName: string;
    lastName: string;
  };
  createdAt?: string;
  updatedAt?: string;
}