import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { AuthGuard } from './guards/auth.guard';

// Guest
import { GuestListComponent } from './components/guest/guest-list/guest-list.component';
import { GuestFormComponent } from './components/guest/guest-form/guest-form.component';
import { GuestDetailsComponent } from './components/guest/guest-details/guest-details.component';

// Room Type
import { RoomTypeListComponent } from './components/room-type/room-type-list/room-type-list.component';
import { RoomTypeFormComponent } from './components/room-type/room-type-form/room-type-form.component';

// Room
import { RoomListComponent } from './components/room/room-list/room-list.component';
import { RoomFormComponent } from './components/room/room-form/room-form.component';
import { RoomDetailsComponent } from './components/room/room-details/room-details.component';

// Booking
import { BookingListComponent } from './components/booking/booking-list/booking-list.component';
import { BookingFormComponent } from './components/booking/booking-form/booking-form.component';
import { BookingDetailsComponent } from './components/booking/booking-details/booking-details.component';

// Payment
import { PaymentListComponent } from './components/payment/payment-list/payment-list.component';
import { PaymentFormComponent } from './components/payment/payment-form/payment-form.component';

// Invoice
import { InvoiceListComponent } from './components/invoice/invoice-list/invoice-list.component';
import { InvoiceDetailsComponent } from './components/invoice/invoice-details/invoice-details.component';
import { InvoiceFormComponent } from './components/invoice/invoice-form/invoice-form.component';

// Housekeeping
import { HousekeepingListComponent } from './components/housekeeping/housekeeping-list/housekeeping-list.component';
import { HousekeepingFormComponent } from './components/housekeeping/housekeeping-form/housekeeping-form.component';

// Staff
import { StaffListComponent } from './components/staff/staff-list/staff-list.component';
import { StaffFormComponent } from './components/staff/staff-form/staff-form.component';

// Amenity
import { AmenityListComponent } from './components/amenity/amenity-list/amenity-list.component';
import { AmenityFormComponent } from './components/amenity/amenity-form/amenity-form.component';

const protectedChildren: Routes = [
  { path: '', component: HomeComponent },

  // Guest routes
  { path: 'guests', component: GuestListComponent },
  { path: 'guests/new', component: GuestFormComponent },
  { path: 'guests/edit/:id', component: GuestFormComponent },
  { path: 'guests/:id', component: GuestDetailsComponent },

  // Room Type routes
  { path: 'room-types', component: RoomTypeListComponent },
  { path: 'room-types/new', component: RoomTypeFormComponent },
  { path: 'room-types/edit/:id', component: RoomTypeFormComponent },

  // Room routes
  { path: 'rooms', component: RoomListComponent },
  { path: 'rooms/new', component: RoomFormComponent },
  { path: 'rooms/edit/:id', component: RoomFormComponent },
  { path: 'rooms/:id', component: RoomDetailsComponent },

  // Booking routes
  { path: 'bookings', component: BookingListComponent },
  { path: 'bookings/new', component: BookingFormComponent },
  { path: 'bookings/edit/:id', component: BookingFormComponent },
  { path: 'bookings/:id', component: BookingDetailsComponent },

  // Payment routes
  { path: 'payments', component: PaymentListComponent },
  { path: 'payments/new', component: PaymentFormComponent },
  { path: 'payments/edit/:id', component: PaymentFormComponent },

  // Invoice routes
  { path: 'invoices', component: InvoiceListComponent },
  { path: 'invoices/new', component: InvoiceFormComponent },
  { path: 'invoices/:id', component: InvoiceDetailsComponent },

  // Housekeeping routes
  { path: 'housekeeping', component: HousekeepingListComponent },
  { path: 'housekeeping/new', component: HousekeepingFormComponent },
  { path: 'housekeeping/edit/:id', component: HousekeepingFormComponent },

  // Staff routes
  { path: 'staff', component: StaffListComponent },
  { path: 'staff/new', component: StaffFormComponent },
  { path: 'staff/edit/:id', component: StaffFormComponent },

  // Amenity routes
  { path: 'amenities', component: AmenityListComponent },
  { path: 'amenities/new', component: AmenityFormComponent },
  { path: 'amenities/edit/:id', component: AmenityFormComponent }
];

const routes: Routes = [
  // Public routes
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // All other routes require authentication
  { path: '', canActivateChild: [AuthGuard], children: protectedChildren },

  // Unknown routes -> login
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]  // IMPORTANT: This line exports RouterModule
})
export class AppRoutingModule { }