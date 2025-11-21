export interface Payment {
  id?: number;
  amount: number;
  paymentMethod: 'CASH' | 'CREDIT_CARD' | 'DEBIT_CARD' | 'UPI' | 'NET_BANKING';
  paymentStatus: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
  transactionId?: string;
  paymentDate: string;
  booking?: {
    id: number;
    checkInDate?: string;
    totalAmount?: number;
    guest?: {
      firstName: string;
      lastName: string;
    };
    room?: {
      roomNumber: string;
    };
  };
}