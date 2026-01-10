import { Component } from '@angular/core';
import { LookupConfig } from '../lookup-crud/lookup-crud.component';

@Component({
  selector: 'app-agents-list',
  template: '<app-lookup-crud [config]="config"></app-lookup-crud>'
})
export class AgentsListComponent {
  config: LookupConfig = {
    title: 'Agents',
    singularName: 'Agent',
    fields: [
      { name: 'name', label: 'Agent Name', type: 'text', required: true },
      { name: 'contactPerson', label: 'Contact Person', type: 'text' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'phone', label: 'Phone', type: 'text' },
      { name: 'address', label: 'Address', type: 'textarea' }
    ]
  };
}
