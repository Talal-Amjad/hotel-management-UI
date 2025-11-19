export interface HousekeepingTask {
  id?: number;
  roomId: number;
  roomNumber?: string;
  staffId: number;
  staffName?: string;
  taskType: 'CLEANING' | 'MAINTENANCE' | 'INSPECTION' | 'LAUNDRY';
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  assignedDate: string;
  completedDate?: string;
  notes?: string;
}