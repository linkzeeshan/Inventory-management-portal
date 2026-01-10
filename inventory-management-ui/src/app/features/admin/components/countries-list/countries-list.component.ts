import { Component } from '@angular/core';
import { LookupConfig } from '../lookup-crud/lookup-crud.component';

@Component({
  selector: 'app-countries-list',
  template: '<app-lookup-crud [config]="config"></app-lookup-crud>'
})
export class CountriesListComponent {
  config: LookupConfig = {
    title: 'Countries',
    singularName: 'Country',
    fields: [
      { name: 'name', label: 'Country Name', type: 'text', required: true },
      { name: 'code', label: 'Country Code', type: 'text', required: true },
      { name: 'currency', label: 'Currency', type: 'text' }
    ]
  };
}
