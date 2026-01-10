import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Invoice } from '../../../../core/services/api/invoices-api.service';

@Component({
  selector: 'app-invoice-form',
  templateUrl: './invoice-form.component.html',
  styleUrls: ['./invoice-form.component.scss']
})
export class InvoiceFormComponent implements OnInit {
  @Input() invoice: Invoice | null = null;
  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    if (this.invoice) {
      this.form.patchValue(this.invoice);
    }
  }

  private initForm(): void {
    this.form = this.fb.group({
      invoiceNumber: ['', Validators.required],
      invoiceDate: [new Date(), Validators.required],
      deliveryOrderId: ['', Validators.required],
      partyId: ['', Validators.required],
      totalAmount: ['', [Validators.required, Validators.min(0)]],
      paymentStatus: ['Unpaid', Validators.required],
      remarks: ['']
    });
  }

  onSubmit(): void {
    if (this.form.valid) {
      const formValue = this.form.value;
      if (this.invoice) {
        this.save.emit({ ...formValue, id: this.invoice.id });
      } else {
        this.save.emit(formValue);
      }
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
