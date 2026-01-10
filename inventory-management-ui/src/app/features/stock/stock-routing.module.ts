import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StockListComponent } from './components/stock-list/stock-list.component';
import { StockFormComponent } from './components/stock-form/stock-form.component';

const routes: Routes = [
  {
    path: '',
    component: StockListComponent
  },
  {
    path: 'create',
    component: StockFormComponent
  },
  {
    path: 'edit/:id',
    component: StockFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StockRoutingModule { }
