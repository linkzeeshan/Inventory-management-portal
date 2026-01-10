import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';

import { BookingsRoutingModule } from './bookings-routing.module';
import { BookingsListComponent } from './components/bookings-list/bookings-list.component';
import { BookingFormComponent } from './components/booking-form/booking-form.component';
import { BookingDetailComponent } from './components/booking-detail/booking-detail.component';

@NgModule({
  declarations: [
    BookingsListComponent,
    BookingFormComponent,
    BookingDetailComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    BookingsRoutingModule
  ]
})
export class BookingsModule { }
