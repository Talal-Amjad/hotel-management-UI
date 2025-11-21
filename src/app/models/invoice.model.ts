export interface Invoice {
  id?: number;
  invoiceNumber: string;
  invoiceDate: string;
  totalAmount: number;
  taxAmount: number;
  discountAmount: number;
  payment?: {
    id: number;
    amount: number;
    paymentMethod: string;
    booking?: {
      id: number;
      guest?: {
        firstName: string;
        lastName: string;
      };
      room?: {
        roomNumber: string;
      };
    };
  };
}