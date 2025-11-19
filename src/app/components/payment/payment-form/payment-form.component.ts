import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PaymentService } from '../../../services/payment.service';
import { BookingService } from '../../../services/booking.service';
import { Payment } from '../../../models/payment.model';
import { Booking } from '../../../models/booking.model';

@Component({
  selector: 'app-payment-form',
  templateUrl: './payment-form.component.html',
  styleUrls: ['./payment-form.component.css']
})
export class PaymentFormComponent implements OnInit {
  payment: Payment = {
    bookingId: 0,
    amount: 0,
    paymentMethod: 'CASH',
    paymentStatus: 'PENDING',
    transactionId: '',
    paymentDate: new Date().toISOString().split('T')[0]
  };

  bookings: Booking[] = [];
  isEditMode = false;
  paymentId: number | null = null;
  submitted = false;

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
    this.paymentService.getPaymentById(id).subscribe({
      next: (data) => {
        if (data) {
          this.payment = data;
        }
      }
    });
  }

  generateTransactionId(): void {
    this.payment.transactionId = 'TXN' + Date.now();
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.isEditMode && this.paymentId) {
      this.paymentService.updatePayment(this.paymentId, this.payment).subscribe({
        next: () => {
          alert('Payment updated successfully!');
          this.router.navigate(['/payments']);
        },
        error: (error) => {
          console.error('Error updating payment:', error);
        }
      });
    } else {
      this.paymentService.createPayment(this.payment).subscribe({
        next: () => {
          alert('Payment created successfully!');
          this.router.navigate(['/payments']);
        },
        error: (error) => {
          console.error('Error creating payment:', error);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/payments']);
  }
}