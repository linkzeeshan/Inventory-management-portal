import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DeliveryOrdersListComponent } from './components/delivery-orders-list/delivery-orders-list.component';
import { DeliveryOrderFormComponent } from './components/delivery-order-form/delivery-order-form.component';

const routes: Routes = [
  {
    path: '',
    component: DeliveryOrdersListComponent
  },
  {
    path: 'create',
    component: DeliveryOrderFormComponent
  },
  {
    path: 'edit/:id',
    component: DeliveryOrderFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DeliveryOrdersRoutingModule { }
