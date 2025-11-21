import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { InvoiceService } from '../../../services/invoice.service';
import { PaymentService } from '../../../services/payment.service';

@Component({
  selector: 'app-invoice-form',
  templateUrl: './invoice-form.component.html',
  styleUrls: ['./invoice-form.component.css']
})
export class InvoiceFormComponent implements OnInit {
  invoice: any = {
    invoiceNumber: '',
    totalAmount: 0,
    taxAmount: 0,
    discountAmount: 0,
    payment: { id: 0 }
  };

  payments: any[] = [];
  loading = false;
  submitted = false;
  errorMessage = '';
  isEditMode = false;
  invoiceId: number | null = null;

  constructor(
    private invoiceService: InvoiceService,
    private paymentService: PaymentService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadPayments();
    // pre-generate invoice number
    this.invoiceService.generateInvoiceNumber().subscribe({
      next: (num) => this.invoice.invoiceNumber = num,
      error: (err) => console.warn('Could not generate invoice number:', err)
    });

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.invoiceId = +params['id'];
        this.loadInvoice(this.invoiceId);
      }
    });
  }

  loadPayments(): void {
    this.paymentService.getAllPayments().subscribe({
      next: (data) => this.payments = data,
      error: (err) => console.error('Error loading payments:', err)
    });
  }

  loadInvoice(id: number): void {
    this.loading = true;
    this.invoiceService.getInvoiceById(id).subscribe({
      next: (data) => {
        this.invoice = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err.message;
        this.loading = false;
      }
    });
  }

  getGrandTotal(): number {
    return (this.invoice.totalAmount || 0) + (this.invoice.taxAmount || 0) - (this.invoice.discountAmount || 0);
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.loading = true;

    const payload: any = {
      invoiceNumber: this.invoice.invoiceNumber,
      totalAmount: Number(this.invoice.totalAmount) || 0,
      taxAmount: Number(this.invoice.taxAmount) || 0,
      discountAmount: Number(this.invoice.discountAmount) || 0,
      payment: { id: Number(this.invoice.payment?.id) || 0 }
    };

    if (this.isEditMode && this.invoiceId) {
      // Update not implemented on backend in this UI; call create for simplicity
      this.invoiceService.createInvoice(payload).subscribe({
        next: () => { alert('Invoice updated (created) successfully!'); this.router.navigate(['/invoices']); },
        error: (err) => { this.errorMessage = err.message; this.loading = false; }
      });
    } else {
      this.invoiceService.createInvoice(payload).subscribe({
        next: () => { alert('Invoice created successfully!'); this.router.navigate(['/invoices']); },
        error: (err) => { this.errorMessage = err.message; this.loading = false; }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/invoices']);
  }
}
