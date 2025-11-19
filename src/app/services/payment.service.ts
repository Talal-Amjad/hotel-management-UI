import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Payment } from '../models/payment.model';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private payments: Payment[] = [
    {
      id: 1,
      bookingId: 1,
      amount: 599.96,
      paymentMethod: 'CREDIT_CARD',
      paymentStatus: 'COMPLETED',
      transactionId: 'TXN001234',
      paymentDate: '2024-05-20'
    },
    {
      id: 2,
      bookingId: 2,
      amount: 1499.95,
      paymentMethod: 'ONLINE',
      paymentStatus: 'PENDING',
      transactionId: 'TXN001235',
      paymentDate: '2024-05-22'
    },
    {
      id: 3,
      bookingId: 3,
      amount: 299.97,
      paymentMethod: 'CASH',
      paymentStatus: 'COMPLETED',
      transactionId: 'TXN001236',
      paymentDate: '2024-05-25'
    },
    {
      id: 4,
      bookingId: 4,
      amount: 2999.95,
      paymentMethod: 'DEBIT_CARD',
      paymentStatus: 'COMPLETED',
      transactionId: 'TXN001237',
      paymentDate: '2024-05-25'
    },
    {
      id: 5,
      bookingId: 5,
      amount: 299.97,
      paymentMethod: 'ONLINE',
      paymentStatus: 'REFUNDED',
      transactionId: 'TXN001238',
      paymentDate: '2024-05-18'
    }
  ];

  private nextId = 6;

  constructor() { }

  getAllPayments(): Observable<Payment[]> {
    return of(this.payments).pipe(delay(500));
  }

  getPaymentById(id: number): Observable<Payment | undefined> {
    const payment = this.payments.find(p => p.id === id);
    return of(payment).pipe(delay(500));
  }

  createPayment(payment: Payment): Observable<Payment> {
    const newPayment = { ...payment, id: this.nextId++ };
    this.payments.push(newPayment);
    return of(newPayment).pipe(delay(500));
  }

  updatePayment(id: number, payment: Payment): Observable<Payment> {
    const index = this.payments.findIndex(p => p.id === id);
    if (index !== -1) {
      this.payments[index] = { ...payment, id };
      return of(this.payments[index]).pipe(delay(500));
    }
    return of(payment).pipe(delay(500));
  }

  deletePayment(id: number): Observable<boolean> {
    const index = this.payments.findIndex(p => p.id === id);
    if (index !== -1) {
      this.payments.splice(index, 1);
      return of(true).pipe(delay(500));
    }
    return of(false).pipe(delay(500));
  }
}