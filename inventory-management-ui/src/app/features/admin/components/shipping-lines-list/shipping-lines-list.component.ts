import { Component } from '@angular/core';
import { LookupConfig } from '../lookup-crud/lookup-crud.component';

@Component({
  selector: 'app-shipping-lines-list',
  template: '<app-lookup-crud [config]="config"></app-lookup-crud>'
})
export class ShippingLinesListComponent {
  config: LookupConfig = {
    title: 'Shipping Lines',
    singularName: 'Shipping Line',
    fields: [
      { name: 'name', label: 'Shipping Line Name', type: 'text', required: true },
      { name: 'code', label: 'Code', type: 'text' },
      { name: 'contactPerson', label: 'Contact Person', type: 'text' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'phone', label: 'Phone', type: 'text' }
    ]
  };
}
