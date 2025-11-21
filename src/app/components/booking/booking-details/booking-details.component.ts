import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingService } from '../../../services/booking.service';
import { Booking } from '../../../models/booking.model';

@Component({
  selector: 'app-booking-details',
  templateUrl: './booking-details.component.html',
  styleUrls: ['./booking-details.component.css']
})
export class BookingDetailsComponent implements OnInit {
  booking: Booking | null = null;
  loading = true;
  errorMessage = '';

  constructor(
    private bookingService: BookingService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.loadBooking(id);
    });
  }

  loadBooking(id: number): void {
    this.loading = true;
    this.errorMessage = '';
    
    this.bookingService.getBookingById(id).subscribe({
      next: (data) => {
        console.log('✅ Booking loaded:', data);
        this.booking = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Error loading booking:', error);
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  editBooking(): void {
    if (this.booking?.id) {
      this.router.navigate(['/bookings/edit', this.booking.id]);
    }
  }

  deleteBooking(): void {
    if (this.booking?.id && confirm('Are you sure you want to delete this booking?')) {
      this.bookingService.deleteBooking(this.booking.id).subscribe({
        next: (response) => {
          console.log('✅ Booking deleted:', response);
          alert('Booking deleted successfully!');
          this.router.navigate(['/bookings']);
        },
        error: (error) => {
          console.error('❌ Error deleting booking:', error);
          alert('Error: ' + error.message);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/bookings']);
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

  getDaysStay(): number {
    if (this.booking) {
      const checkIn = new Date(this.booking.checkInDate);
      const checkOut = new Date(this.booking.checkOutDate);
      return Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 3600 * 24));
    }
    return 0;
  }
}