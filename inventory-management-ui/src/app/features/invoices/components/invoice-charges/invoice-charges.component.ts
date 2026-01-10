import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-invoice-charges',
  templateUrl: './invoice-charges.component.html',
  styleUrls: ['./invoice-charges.component.scss']
})
export class InvoiceChargesComponent {
  @Input() charges: any[] = [];
}
