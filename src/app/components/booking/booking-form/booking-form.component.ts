import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingService } from '../../../services/booking.service';
import { GuestService } from '../../../services/guest.service';
import { RoomService } from '../../../services/room.service';
import { Booking } from '../../../models/booking.model';
import { Guest } from '../../../models/guest.model';
import { Room } from '../../../models/room.model';

@Component({
  selector: 'app-booking-form',
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.css']
})
export class BookingFormComponent implements OnInit {
  booking: Booking = {
    guestId: 0,
    roomId: 0,
    checkInDate: '',
    checkOutDate: '',
    numberOfGuests: 1,
    totalAmount: 0,
    status: 'PENDING',
    specialRequests: ''
  };

  guests: Guest[] = [];
  rooms: Room[] = [];
  isEditMode = false;
  bookingId: number | null = null;
  submitted = false;

  constructor(
    private bookingService: BookingService,
    private guestService: GuestService,
    private roomService: RoomService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadGuests();
    this.loadRooms();

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.bookingId = +params['id'];
        this.loadBooking(this.bookingId);
      }
    });
  }

  loadGuests(): void {
    this.guestService.getAllGuests().subscribe({
      next: (data) => {
        this.guests = data;
      }
    });
  }

  loadRooms(): void {
    this.roomService.getAllRooms().subscribe({
      next: (data) => {
        this.rooms = data.filter(r => r.status === 'AVAILABLE');
      }
    });
  }

  loadBooking(id: number): void {
    this.bookingService.getBookingById(id).subscribe({
      next: (data) => {
        if (data) {
          this.booking = data;
        }
      }
    });
  }

  calculateTotal(): void {
    if (this.booking.checkInDate && this.booking.checkOutDate) {
      const checkIn = new Date(this.booking.checkInDate);
      const checkOut = new Date(this.booking.checkOutDate);
      const days = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 3600 * 24));
      
      // Simple calculation - in real app, get room price
      this.booking.totalAmount = days * 100;
    }
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.isEditMode && this.bookingId) {
      this.bookingService.updateBooking(this.bookingId, this.booking).subscribe({
        next: () => {
          alert('Booking updated successfully!');
          this.router.navigate(['/bookings']);
        },
        error: (error) => {
          console.error('Error updating booking:', error);
        }
      });
    } else {
      this.bookingService.createBooking(this.booking).subscribe({
        next: () => {
          alert('Booking created successfully!');
          this.router.navigate(['/bookings']);
        },
        error: (error) => {
          console.error('Error creating booking:', error);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/bookings']);
  }
}