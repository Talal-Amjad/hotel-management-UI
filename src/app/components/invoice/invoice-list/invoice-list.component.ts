import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { InvoiceService } from '../../../services/invoice.service';
import { Invoice } from '../../../models/invoice.model';

@Component({
  selector: 'app-invoice-list',
  templateUrl: './invoice-list.component.html',
  styleUrls: ['./invoice-list.component.css']
})
export class InvoiceListComponent implements OnInit {
  invoices: Invoice[] = [];
  filteredInvoices: Invoice[] = [];
  searchTerm: string = '';
  loading = true;
  errorMessage = '';

  constructor(
    private invoiceService: InvoiceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadInvoices();
  }

  loadInvoices(): void {
    this.loading = true;
    this.errorMessage = '';
    
    this.invoiceService.getAllInvoices().subscribe({
      next: (data) => {
        console.log('✅ Invoices loaded:', data);
        this.invoices = data;
        this.filteredInvoices = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Error loading invoices:', error);
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  searchInvoices(): void {
    if (!this.searchTerm) {
      this.filteredInvoices = this.invoices;
      return;
    }

    const term = this.searchTerm.toLowerCase();
    this.filteredInvoices = this.invoices.filter(invoice =>
      invoice.invoiceNumber.toLowerCase().includes(term) ||
      invoice.id?.toString().includes(term)
    );
  }

  viewInvoice(id: number): void {
    this.router.navigate(['/invoices', id]);
  }

  addNewInvoice(): void {
    this.router.navigate(['/invoices/new']);
  }

  deleteInvoice(id: number): void {
    if (confirm('Are you sure you want to delete this invoice?')) {
      this.invoiceService.deleteInvoice(id).subscribe({
        next: (response) => {
          console.log('✅ Invoice deleted:', response);
          alert('Invoice deleted successfully!');
          this.loadInvoices();
        },
        error: (error) => {
          console.error('❌ Error deleting invoice:', error);
          alert('Error: ' + error.message);
        }
      });
    }
  }
}