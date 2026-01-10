import { Component } from '@angular/core';
import { LookupConfig } from '../lookup-crud/lookup-crud.component';

@Component({
  selector: 'app-brokers-list',
  template: '<app-lookup-crud [config]="config"></app-lookup-crud>'
})
export class BrokersListComponent {
  config: LookupConfig = {
    title: 'Brokers',
    singularName: 'Broker',
    fields: [
      { name: 'name', label: 'Broker Name', type: 'text', required: true },
      { name: 'contactPerson', label: 'Contact Person', type: 'text' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'phone', label: 'Phone', type: 'text' },
      { name: 'commission', label: 'Commission %', type: 'number' }
    ]
  };
}
