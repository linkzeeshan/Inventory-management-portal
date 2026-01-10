import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';

import { StockRoutingModule } from './stock-routing.module';
import { StockListComponent } from './components/stock-list/stock-list.component';
import { StockDetailComponent } from './components/stock-detail/stock-detail.component';
import { StockMovementsComponent } from './components/stock-movements/stock-movements.component';
import { StockFormComponent } from './components/stock-form/stock-form.component';
import { StockActivityComponent } from './components/stock-activity/stock-activity.component';

@NgModule({
  declarations: [
    StockListComponent,
    StockDetailComponent,
    StockMovementsComponent,
    StockFormComponent,
    StockActivityComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    StockRoutingModule
  ]
})
export class StockModule { }
