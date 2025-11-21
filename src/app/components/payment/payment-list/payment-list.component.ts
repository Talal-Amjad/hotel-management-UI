import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PaymentService } from '../../../services/payment.service';
import { Payment } from '../../../models/payment.model';

@Component({
  selector: 'app-payment-list',
  templateUrl: './payment-list.component.html',
  styleUrls: ['./payment-list.component.css']
})
export class PaymentListComponent implements OnInit {
  payments: Payment[] = [];
  filteredPayments: Payment[] = [];
  searchTerm: string = '';
  statusFilter: string = 'ALL';
  loading = true;
  errorMessage = '';

  constructor(
    private paymentService: PaymentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  loadPayments(): void {
    this.loading = true;
    this.errorMessage = '';
    
    this.paymentService.getAllPayments().subscribe({
      next: (data) => {
        console.log('✅ Payments loaded:', data);
        this.payments = data;
        this.filteredPayments = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Error loading payments:', error);
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  filterPayments(): void {
    let filtered = this.payments;

    if (this.statusFilter !== 'ALL') {
      filtered = filtered.filter(p => p.paymentStatus === this.statusFilter);
    }

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(p =>
        p.transactionId?.toLowerCase().includes(term) ||
        p.id?.toString().includes(term)
      );
    }

    this.filteredPayments = filtered;
  }

  editPayment(id: number): void {
    this.router.navigate(['/payments/edit', id]);
  }

  deletePayment(id: number): void {
    if (confirm('Are you sure you want to delete this payment?')) {
      this.paymentService.deletePayment(id).subscribe({
        next: (response) => {
          console.log('✅ Payment deleted:', response);
          alert('Payment deleted successfully!');
          this.loadPayments();
        },
        error: (error) => {
          console.error('❌ Error deleting payment:', error);
          alert('Error: ' + error.message);
        }
      });
    }
  }

  addNewPayment(): void {
    this.router.navigate(['/payments/new']);
  }

  getStatusBadgeClass(status: string): string {
    const classes: any = {
      'PENDING': 'bg-warning',
      'COMPLETED': 'bg-success',
      'FAILED': 'bg-danger',
      'REFUNDED': 'bg-info'
    };
    return classes[status] || 'bg-secondary';
  }
}