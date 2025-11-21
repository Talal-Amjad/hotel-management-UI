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
  errorMessage = '';

  constructor(
    private bookingService: BookingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.loading = true;
    this.errorMessage = '';
    
    this.bookingService.getAllBookings().subscribe({
      next: (data) => {
        console.log('✅ Bookings loaded:', data);
        this.bookings = data;
        this.filteredBookings = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Error loading bookings:', error);
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  searchBookings(): void {
    this.filterBookings();
  }

  filterBookings(): void {
    let filtered = this.bookings;

    // Filter by status
    if (this.statusFilter !== 'ALL') {
      filtered = filtered.filter(b => b.status === this.statusFilter);
    }

    // Filter by search term
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(b =>
        // Search in guest name
        b.guest?.firstName?.toLowerCase().includes(term) ||
        b.guest?.lastName?.toLowerCase().includes(term) ||
        // Search in room number
        b.room?.roomNumber?.toLowerCase().includes(term) ||
        // Search in booking ID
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
        next: (response) => {
          console.log('✅ Booking deleted:', response);
          alert('Booking deleted successfully!');
          this.loadBookings(); // Reload list
        },
        error: (error) => {
          console.error('❌ Error deleting booking:', error);
          alert('Error: ' + error.message);
        }
      });
    }
  }

  addNewBooking(): void {
    this.router.navigate(['/bookings/new']);
  }

  getStatusBadgeClass(status: string): string {
    const classes: { [key: string]: string } = {
      'PENDING': 'bg-warning text-dark',
      'CONFIRMED': 'bg-success',
      'CHECKED_IN': 'bg-info',
      'CHECKED_OUT': 'bg-secondary',
      'CANCELLED': 'bg-danger'
    };
    return classes[status] || 'bg-secondary';
  }
}