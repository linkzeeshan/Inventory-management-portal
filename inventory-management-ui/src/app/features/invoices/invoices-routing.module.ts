import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InvoicesListComponent } from './components/invoices-list/invoices-list.component';
import { InvoiceWizardComponent } from './components/invoice-wizard/invoice-wizard.component';
import { InvoiceDetailComponent } from './components/invoice-detail/invoice-detail.component';

const routes: Routes = [
  {
    path: '',
    component: InvoicesListComponent
  },
  {
    path: 'create',
    component: InvoiceWizardComponent
  },
  {
    path: 'view/:id',
    component: InvoiceDetailComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InvoicesRoutingModule { }
