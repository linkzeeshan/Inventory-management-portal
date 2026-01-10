import { Component } from '@angular/core';
import { LookupConfig } from '../lookup-crud/lookup-crud.component';

@Component({
  selector: 'app-banks-list',
  template: '<app-lookup-crud [config]="config"></app-lookup-crud>'
})
export class BanksListComponent {
  config: LookupConfig = {
    title: 'Banks',
    singularName: 'Bank',
    fields: [
      { name: 'name', label: 'Bank Name', type: 'text', required: true },
      { name: 'branchName', label: 'Branch Name', type: 'text' },
      { name: 'accountNumber', label: 'Account Number', type: 'text' },
      { name: 'swiftCode', label: 'SWIFT Code', type: 'text' },
      { name: 'address', label: 'Address', type: 'textarea' }
    ]
  };
}
