import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BookingsListComponent } from './components/bookings-list/bookings-list.component';
import { BookingFormComponent } from './components/booking-form/booking-form.component';

const routes: Routes = [
  {
    path: '',
    component: BookingsListComponent
  },
  {
    path: 'create',
    component: BookingFormComponent
  },
  {
    path: 'edit/:id',
    component: BookingFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BookingsRoutingModule { }
