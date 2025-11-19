import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Invoice } from '../models/invoice.model';

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {
  private invoices: Invoice[] = [
    {
      id: 1,
      paymentId: 1,
      bookingId: 1,
      invoiceNumber: 'INV-2024-001',
      issueDate: '2024-05-20',
      totalAmount: 599.96,
      taxAmount: 59.99,
      discountAmount: 0,
      grandTotal: 659.95
    },
    {
      id: 2,
      paymentId: 3,
      bookingId: 3,
      invoiceNumber: 'INV-2024-002',
      issueDate: '2024-05-25',
      totalAmount: 299.97,
      taxAmount: 29.99,
      discountAmount: 15.00,
      grandTotal: 314.96
    },
    {
      id: 3,
      paymentId: 4,
      bookingId: 4,
      invoiceNumber: 'INV-2024-003',
      issueDate: '2024-05-25',
      totalAmount: 2999.95,
      taxAmount: 299.99,
      discountAmount: 100.00,
      grandTotal: 3199.94
    },
    {
      id: 4,
      paymentId: 2,
      bookingId: 2,
      invoiceNumber: 'INV-2024-004',
      issueDate: '2024-05-22',
      totalAmount: 1499.95,
      taxAmount: 149.99,
      discountAmount: 50.00,
      grandTotal: 1599.94
    },
    {
      id: 5,
      paymentId: 5,
      bookingId: 5,
      invoiceNumber: 'INV-2024-005',
      issueDate: '2024-05-18',
      totalAmount: 299.97,
      taxAmount: 29.99,
      discountAmount: 0,
      grandTotal: 329.96
    }
  ];

  private nextId = 6;

  constructor() { }

  getAllInvoices(): Observable<Invoice[]> {
    return of(this.invoices).pipe(delay(500));
  }

  getInvoiceById(id: number): Observable<Invoice | undefined> {
    const invoice = this.invoices.find(i => i.id === id);
    return of(invoice).pipe(delay(500));
  }

  createInvoice(invoice: Invoice): Observable<Invoice> {
    const newInvoice = { ...invoice, id: this.nextId++ };
    this.invoices.push(newInvoice);
    return of(newInvoice).pipe(delay(500));
  }

  deleteInvoice(id: number): Observable<boolean> {
    const index = this.invoices.findIndex(i => i.id === id);
    if (index !== -1) {
      this.invoices.splice(index, 1);
      return of(true).pipe(delay(500));
    }
    return of(false).pipe(delay(500));
  }
}