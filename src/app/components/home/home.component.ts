import { Component, OnInit } from '@angular/core';
import { GuestService } from '../../services/guest.service';
import { BookingService } from '../../services/booking.service';
import { RoomService } from '../../services/room.service';
import { PaymentService } from '../../services/payment.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  stats = {
    totalGuests: 0,
    totalBookings: 0,
    availableRooms: 0,
    totalRevenue: 0
  };

  recentBookings: any[] = [];
  loading = true;

  constructor(
    private guestService: GuestService,
    private bookingService: BookingService,
    private roomService: RoomService,
    private paymentService: PaymentService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    // Load stats
    this.guestService.getAllGuests().subscribe(guests => {
      this.stats.totalGuests = guests.length;
    });

    this.bookingService.getAllBookings().subscribe(bookings => {
      this.stats.totalBookings = bookings.length;
      this.recentBookings = bookings.slice(0, 5);
    });

    this.roomService.getAllRooms().subscribe(rooms => {
      this.stats.availableRooms = rooms.filter(r => r.status === 'AVAILABLE').length;
    });

    this.paymentService.getAllPayments().subscribe(payments => {
      this.stats.totalRevenue = payments
        .filter(p => p.paymentStatus === 'COMPLETED')
        .reduce((sum, p) => sum + p.amount, 0);
      this.loading = false;
    });
  }
}