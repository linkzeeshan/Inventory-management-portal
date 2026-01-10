import { Component } from '@angular/core';
import { LookupConfig } from '../lookup-crud/lookup-crud.component';

@Component({
  selector: 'app-buyers-list',
  template: '<app-lookup-crud [config]="config"></app-lookup-crud>'
})
export class BuyersListComponent {
  config: LookupConfig = {
    title: 'Buyers',
    singularName: 'Buyer',
    fields: [
      { name: 'name', label: 'Buyer Name', type: 'text', required: true },
      { name: 'contactPerson', label: 'Contact Person', type: 'text' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'phone', label: 'Phone', type: 'text' },
      { name: 'address', label: 'Address', type: 'textarea' }
    ]
  };
}
