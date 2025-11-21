import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Invoice } from '../models/invoice.model';

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {
  private apiUrl = `${environment.apiUrl}/invoices`;

  constructor(private http: HttpClient) {
    console.log('🔧 InvoiceService initialized');
    console.log('🌐 API URL:', this.apiUrl);
  }

  getAllInvoices(): Observable<Invoice[]> {
    console.log('📡 GET all invoices');
    return this.http.get<Invoice[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  getInvoiceById(id: number): Observable<Invoice> {
    console.log('📡 GET invoice by ID:', id);
    return this.http.get<Invoice>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  getInvoiceByNumber(invoiceNumber: string): Observable<Invoice> {
    console.log('📡 GET invoice by number:', invoiceNumber);
    return this.http.get<Invoice>(`${this.apiUrl}/number?invoiceNumber=${invoiceNumber}`).pipe(
      catchError(this.handleError)
    );
  }

  getInvoiceByPayment(paymentId: number): Observable<Invoice> {
    console.log('📡 GET invoice by payment:', paymentId);
    return this.http.get<Invoice>(`${this.apiUrl}/payment/${paymentId}`).pipe(
      catchError(this.handleError)
    );
  }

  generateInvoiceNumber(): Observable<string> {
    console.log('📡 GET generate invoice number');
    return this.http.get(`${this.apiUrl}/generate-number`, { responseType: 'text' }).pipe(
      catchError(this.handleError)
    );
  }

  createInvoice(invoice: any): Observable<Invoice> {
    console.log('📡 POST create invoice:', invoice);
    return this.http.post<Invoice>(this.apiUrl, invoice).pipe(
      catchError(this.handleError)
    );
  }

  deleteInvoice(id: number): Observable<any> {
    console.log('📡 DELETE invoice:', id);
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any) {
    let errorMessage = 'An error occurred';
    console.error('❌ Invoice Service Error:', error);
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      if (error.status === 404) {
        errorMessage = error.error?.message || 'Invoice not found';
      } else if (error.status === 400) {
        errorMessage = error.error?.message || 'Invalid invoice data';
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