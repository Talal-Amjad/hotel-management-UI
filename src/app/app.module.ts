import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AuthInterceptor } from '../interceptors/auth.interceptor';

// Layout Components
import { NavbarComponent } from './components/layout/navbar/navbar.component';
import { FooterComponent } from './components/layout/footer/footer.component';
import { HomeComponent } from './components/home/home.component';

// Guest Components
import { GuestListComponent } from './components/guest/guest-list/guest-list.component';
import { GuestFormComponent } from './components/guest/guest-form/guest-form.component';
import { GuestDetailsComponent } from './components/guest/guest-details/guest-details.component';

// Room Type Components
import { RoomTypeListComponent } from './components/room-type/room-type-list/room-type-list.component';
import { RoomTypeFormComponent } from './components/room-type/room-type-form/room-type-form.component';

// Booking Components
import { BookingListComponent } from './components/booking/booking-list/booking-list.component';
import { BookingFormComponent } from './components/booking/booking-form/booking-form.component';
import { BookingDetailsComponent } from './components/booking/booking-details/booking-details.component';

// Room Components
import { RoomListComponent } from './components/room/room-list/room-list.component';
import { RoomFormComponent } from './components/room/room-form/room-form.component';
import { RoomDetailsComponent } from './components/room/room-details/room-details.component';

// Payment Components
import { PaymentListComponent } from './components/payment/payment-list/payment-list.component';
import { PaymentFormComponent } from './components/payment/payment-form/payment-form.component';

// Invoice Components
import { InvoiceListComponent } from './components/invoice/invoice-list/invoice-list.component';
import { InvoiceDetailsComponent } from './components/invoice/invoice-details/invoice-details.component';
import { InvoiceFormComponent } from './components/invoice/invoice-form/invoice-form.component';

// Housekeeping Components
import { HousekeepingListComponent } from './components/housekeeping/housekeeping-list/housekeeping-list.component';
import { HousekeepingFormComponent } from './components/housekeeping/housekeeping-form/housekeeping-form.component';

// Staff Components
import { StaffListComponent } from './components/staff/staff-list/staff-list.component';
import { StaffFormComponent } from './components/staff/staff-form/staff-form.component';

// Amenity Components
import { AmenityListComponent } from './components/amenity/amenity-list/amenity-list.component';
import { AmenityFormComponent } from './components/amenity/amenity-form/amenity-form.component';

// Auth Components
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    HomeComponent,
    GuestListComponent,
    GuestFormComponent,
    GuestDetailsComponent,
    RoomTypeListComponent,
    RoomTypeFormComponent,
    BookingListComponent,
    BookingFormComponent,
    BookingDetailsComponent,
    RoomListComponent,
    RoomFormComponent,
    RoomDetailsComponent,
    PaymentListComponent,
    PaymentFormComponent,
    InvoiceListComponent,
    InvoiceFormComponent,
    InvoiceDetailsComponent,
    HousekeepingListComponent,
    HousekeepingFormComponent,
    StaffListComponent,
    StaffFormComponent,
    AmenityListComponent,
    AmenityFormComponent,
    LoginComponent,
    RegisterComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }