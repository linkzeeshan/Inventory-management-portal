import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';

import { DeliveryOrdersRoutingModule } from './delivery-orders-routing.module';
import { DeliveryOrdersListComponent } from './components/delivery-orders-list/delivery-orders-list.component';
import { DeliveryOrderFormComponent } from './components/delivery-order-form/delivery-order-form.component';
import { DeliveryOrderDetailComponent } from './components/delivery-order-detail/delivery-order-detail.component';

@NgModule({
  declarations: [
    DeliveryOrdersListComponent,
    DeliveryOrderFormComponent,
    DeliveryOrderDetailComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    DeliveryOrdersRoutingModule
  ]
})
export class DeliveryOrdersModule { }
