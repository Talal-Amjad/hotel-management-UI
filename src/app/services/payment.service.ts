import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Payment } from '../models/payment.model';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private apiUrl = `${environment.apiUrl}/payments`;

  constructor(private http: HttpClient) {
    console.log('🔧 PaymentService initialized');
    console.log('🌐 API URL:', this.apiUrl);
  }

  getAllPayments(): Observable<Payment[]> {
    console.log('📡 GET all payments');
    return this.http.get<Payment[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  getPaymentById(id: number): Observable<Payment> {
    console.log('📡 GET payment by ID:', id);
    return this.http.get<Payment>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  getPaymentByBooking(bookingId: number): Observable<Payment> {
    console.log('📡 GET payment by booking:', bookingId);
    return this.http.get<Payment>(`${this.apiUrl}/booking/${bookingId}`).pipe(
      catchError(this.handleError)
    );
  }

  getPaymentByTransaction(transactionId: string): Observable<Payment> {
    console.log('📡 GET payment by transaction:', transactionId);
    return this.http.get<Payment>(`${this.apiUrl}/transaction?transactionId=${transactionId}`).pipe(
      catchError(this.handleError)
    );
  }

  getPaymentsByStatus(status: string): Observable<Payment[]> {
    console.log('📡 GET payments by status:', status);
    return this.http.get<Payment[]>(`${this.apiUrl}/status/${status}`).pipe(
      catchError(this.handleError)
    );
  }

  createPayment(payment: any): Observable<Payment> {
    console.log('📡 POST create payment:', payment);
    return this.http.post<Payment>(this.apiUrl, payment).pipe(
      catchError(this.handleError)
    );
  }

  updatePayment(id: number, payment: any): Observable<Payment> {
    console.log('📡 PUT update payment:', id, payment);
    return this.http.put<Payment>(`${this.apiUrl}/${id}`, payment).pipe(
      catchError(this.handleError)
    );
  }

  updatePaymentStatus(id: number, status: string): Observable<Payment> {
    console.log('📡 PUT update payment status:', id, status);
    return this.http.put<Payment>(`${this.apiUrl}/${id}/status?status=${status}`, {}).pipe(
      catchError(this.handleError)
    );
  }

  deletePayment(id: number): Observable<any> {
    console.log('📡 DELETE payment:', id);
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any) {
    let errorMessage = 'An error occurred';
    console.error('❌ Payment Service Error:', error);
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      if (error.status === 404) {
        errorMessage = error.error?.message || 'Payment not found';
      } else if (error.status === 400) {
        errorMessage = error.error?.message || 'Invalid payment data';
      } else if (error.status === 401) {
        errorMessage = 'Unauthorized. Please login again.';
      } else if (error.status === 0) {
        errorMessage = 'Cannot connect to server.';
      } else if (error.error && typeof error.error === 'string') {
        errorMessage = error.error;
      } else if (error.error?.message) {
        errorMessage = error.error.message;
      } else {
        errorMessage = `Error: ${error.message}`;
      }
    }
    
    return throwError(() => new Error(errorMessage));
  }
}