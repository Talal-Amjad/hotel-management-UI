import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PaymentService } from '../../../services/payment.service';
import { BookingService } from '../../../services/booking.service';
import { Booking } from '../../../models/booking.model';

@Component({
  selector: 'app-payment-form',
  templateUrl: './payment-form.component.html',
  styleUrls: ['./payment-form.component.css']
})
export class PaymentFormComponent implements OnInit {
  payment: any = {
    amount: 0,
    paymentMethod: 'CASH',
    paymentStatus: 'PENDING',
    transactionId: '',
    booking: { id: 0 }
  };

  bookings: Booking[] = [];
  isEditMode = false;
  paymentId: number | null = null;
  loading = false;
  submitted = false;
  errorMessage = '';

  paymentMethods = ['CASH', 'CREDIT_CARD', 'DEBIT_CARD', 'UPI', 'NET_BANKING'];
  paymentStatuses = ['PENDING', 'COMPLETED', 'FAILED', 'REFUNDED'];

  constructor(
    private paymentService: PaymentService,
    private bookingService: BookingService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadBookings();
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.paymentId = +params['id'];
        this.loadPayment(this.paymentId);
      }
    });
  }

  loadBookings(): void {
    this.bookingService.getAllBookings().subscribe({
      next: (data) => {
        this.bookings = data;
      }
    });
  }

  loadPayment(id: number): void {
    this.loading = true;
    this.paymentService.getPaymentById(id).subscribe({
      next: (data) => {
        this.payment = {
          amount: data.amount,
          paymentMethod: data.paymentMethod,
          paymentStatus: data.paymentStatus,
          transactionId: data.transactionId,
          paymentDate: data.paymentDate,
          booking: { id: data.booking?.id || 0 }
        };
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  generateTransactionId(): void {
    this.payment.transactionId = 'TXN' + Date.now();
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.loading = true;

    // Build payload without `paymentDate` so backend can set it automatically
    const payload: any = {
      amount: this.payment.amount,
      paymentMethod: this.payment.paymentMethod,
      paymentStatus: this.payment.paymentStatus,
      transactionId: this.payment.transactionId,
      booking: { id: this.payment.booking?.id || 0 }
    };

    if (this.isEditMode && this.paymentId) {
      this.paymentService.updatePayment(this.paymentId, payload).subscribe({
        next: () => {
          alert('Payment updated successfully!');
          this.router.navigate(['/payments']);
        },
        error: (error) => {
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    } else {
      this.paymentService.createPayment(payload).subscribe({
        next: () => {
          alert('Payment created successfully!');
          this.router.navigate(['/payments']);
        },
        error: (error) => {
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/payments']);
  }
}