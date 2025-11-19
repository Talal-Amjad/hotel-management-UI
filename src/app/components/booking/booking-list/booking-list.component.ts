import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BookingService } from '../../../services/booking.service';
import { Booking } from '../../../models/booking.model';

@Component({
  selector: 'app-booking-list',
  templateUrl: './booking-list.component.html',
  styleUrls: ['./booking-list.component.css']
})
export class BookingListComponent implements OnInit {
  bookings: Booking[] = [];
  filteredBookings: Booking[] = [];
  searchTerm: string = '';
  statusFilter: string = 'ALL';
  loading = true;

  constructor(
    private bookingService: BookingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.loading = true;
    this.bookingService.getAllBookings().subscribe({
      next: (data) => {
        this.bookings = data;
        this.filteredBookings = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading bookings:', error);
        this.loading = false;
      }
    });
  }

  filterBookings(): void {
    let filtered = this.bookings;

    if (this.statusFilter !== 'ALL') {
      filtered = filtered.filter(b => b.status === this.statusFilter);
    }

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(b =>
        b.guestName?.toLowerCase().includes(term) ||
        b.roomNumber?.includes(term) ||
        b.id?.toString().includes(term)
      );
    }

    this.filteredBookings = filtered;
  }

  viewBooking(id: number): void {
    this.router.navigate(['/bookings', id]);
  }

  editBooking(id: number): void {
    this.router.navigate(['/bookings/edit', id]);
  }

  deleteBooking(id: number): void {
    if (confirm('Are you sure you want to delete this booking?')) {
      this.bookingService.deleteBooking(id).subscribe({
        next: () => {
          this.loadBookings();
        },
        error: (error) => {
          console.error('Error deleting booking:', error);
        }
      });
    }
  }

  addNewBooking(): void {
    this.router.navigate(['/bookings/new']);
  }

  getStatusBadgeClass(status: string): string {
    const classes: any = {
      'PENDING': 'bg-warning',
      'CONFIRMED': 'bg-success',
      'CHECKED_IN': 'bg-info',
      'CHECKED_OUT': 'bg-secondary',
      'CANCELLED': 'bg-danger'
    };
    return classes[status] || 'bg-secondary';
  }
}