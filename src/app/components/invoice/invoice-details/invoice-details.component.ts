import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { InvoiceService } from '../../../services/invoice.service';
import { Invoice } from '../../../models/invoice.model';

@Component({
  selector: 'app-invoice-details',
  templateUrl: './invoice-details.component.html',
  styleUrls: ['./invoice-details.component.css']
})
export class InvoiceDetailsComponent implements OnInit {
  invoice: Invoice | null = null;
  loading = true;
  errorMessage = '';

  constructor(
    private invoiceService: InvoiceService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.loadInvoice(id);
    });
  }

  loadInvoice(id: number): void {
    this.loading = true;
    this.errorMessage = '';
    
    this.invoiceService.getInvoiceById(id).subscribe({
      next: (data) => {
        console.log('✅ Invoice loaded:', data);
        this.invoice = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Error loading invoice:', error);
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  printInvoice(): void {
    window.print();
  }

  deleteInvoice(): void {
    if (this.invoice?.id && confirm('Are you sure you want to delete this invoice?')) {
      this.invoiceService.deleteInvoice(this.invoice.id).subscribe({
        next: () => {
          alert('Invoice deleted successfully!');
          this.router.navigate(['/invoices']);
        },
        error: (error) => {
          alert('Error: ' + error.message);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/invoices']);
  }

  getGrandTotal(): number {
    if (!this.invoice) return 0;
    return this.invoice.totalAmount + this.invoice.taxAmount - this.invoice.discountAmount;
  }
}