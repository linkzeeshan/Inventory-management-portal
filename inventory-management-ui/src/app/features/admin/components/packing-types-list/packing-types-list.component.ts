import { Component } from '@angular/core';
import { LookupConfig } from '../lookup-crud/lookup-crud.component';

@Component({
  selector: 'app-packing-types-list',
  template: '<app-lookup-crud [config]="config"></app-lookup-crud>'
})
export class PackingTypesListComponent {
  config: LookupConfig = {
    title: 'Packing Types',
    singularName: 'Packing Type',
    fields: [
      { name: 'name', label: 'Packing Type Name', type: 'text', required: true },
      { name: 'code', label: 'Code', type: 'text' },
      { name: 'description', label: 'Description', type: 'textarea' }
    ]
  };
}
