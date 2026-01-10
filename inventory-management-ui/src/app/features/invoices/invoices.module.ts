import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';

import { InvoicesRoutingModule } from './invoices-routing.module';
import { InvoicesListComponent } from './components/invoices-list/invoices-list.component';
import { InvoiceFormComponent } from './components/invoice-form/invoice-form.component';
import { InvoiceDetailComponent } from './components/invoice-detail/invoice-detail.component';
import { InvoiceChargesComponent } from './components/invoice-charges/invoice-charges.component';
import { InvoiceWizardComponent } from './components/invoice-wizard/invoice-wizard.component';

@NgModule({
  declarations: [
    InvoicesListComponent,
    InvoiceFormComponent,
    InvoiceDetailComponent,
    InvoiceChargesComponent,
    InvoiceWizardComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    InvoicesRoutingModule
  ]
})
export class InvoicesModule { }
