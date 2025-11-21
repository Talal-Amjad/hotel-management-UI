import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingService } from '../../../services/booking.service';
import { GuestService } from '../../../services/guest.service';
import { RoomService } from '../../../services/room.service';
import { Guest } from '../../../models/guest.model';
import { Room } from '../../../models/room.model';

@Component({
  selector: 'app-booking-form',
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.css']
})
export class BookingFormComponent implements OnInit {
  booking: any = {
    checkInDate: '',
    checkOutDate: '',
    totalAmount: 0,
    status: 'PENDING',
    guest: { id: 0 },
    room: { id: 0 }
  };

  guests: Guest[] = [];
  rooms: Room[] = [];
  isEditMode = false;
  bookingId: number | null = null;
  loading = false;
  submitted = false;
  errorMessage = '';

  bookingStatuses = ['PENDING', 'CONFIRMED', 'CHECKED_IN', 'CHECKED_OUT', 'CANCELLED'];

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
        console.log('✅ Guests loaded:', data);
        this.guests = data;
      },
      error: (error) => {
        console.error('❌ Error loading guests:', error);
      }
    });
  }

  loadRooms(): void {
    this.roomService.getAllRooms().subscribe({
      next: (data) => {
        console.log('✅ Rooms loaded:', data);
        this.rooms = data;
      },
      error: (error) => {
        console.error('❌ Error loading rooms:', error);
      }
    });
  }

  loadBooking(id: number): void {
    this.loading = true;
    this.bookingService.getBookingById(id).subscribe({
      next: (data) => {
        console.log('✅ Booking loaded:', data);
        // Map booking data to form
        this.booking = {
          checkInDate: data.checkInDate,
          checkOutDate: data.checkOutDate,
          totalAmount: data.totalAmount,
          status: data.status,
          guest: { id: data.guest?.id || 0 },
          room: { id: data.room?.id || 0 }
        };
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Error loading booking:', error);
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  calculateTotal(): void {
    const roomId = Number(this.booking.room.id);
    if (this.booking.checkInDate && this.booking.checkOutDate && roomId) {
      const checkIn = new Date(this.booking.checkInDate);
      const checkOut = new Date(this.booking.checkOutDate);
      const msPerDay = 1000 * 3600 * 24;
      const diffMs = checkOut.getTime() - checkIn.getTime();
      const days = Math.ceil(diffMs / msPerDay);

      if (isNaN(days) || days <= 0) {
        this.booking.totalAmount = 0;
        console.warn('⚠️ Invalid date range for total calculation');
        return;
      }

      // Find selected room to get price (compare numeric ids)
      const selectedRoom = this.rooms.find(r => r.id === roomId);
      const pricePerNight = selectedRoom?.roomType?.basePrice || 0;

      this.booking.totalAmount = days * pricePerNight;
      console.log('💰 Total calculated:', this.booking.totalAmount);
    }
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.loading = true;

    if (this.isEditMode && this.bookingId) {
      // UPDATE
      this.bookingService.updateBooking(this.bookingId, this.booking).subscribe({
        next: (response) => {
          console.log('✅ Booking updated:', response);
          alert('Booking updated successfully!');
          this.router.navigate(['/bookings']);
        },
        error: (error) => {
          console.error('❌ Error updating booking:', error);
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    } else {
      // CREATE
      this.bookingService.createBooking(this.booking).subscribe({
        next: (response) => {
          console.log('✅ Booking created:', response);
          alert('Booking created successfully!');
          this.router.navigate(['/bookings']);
        },
        error: (error) => {
          console.error('❌ Error creating booking:', error);
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/bookings']);
  }
}