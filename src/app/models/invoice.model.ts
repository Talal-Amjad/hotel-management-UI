export interface Invoice {
  id?: number;
  paymentId: number;
  bookingId: number;
  invoiceNumber: string;
  issueDate: string;
  totalAmount: number;
  taxAmount: number;
  discountAmount: number;
  grandTotal: number;
}