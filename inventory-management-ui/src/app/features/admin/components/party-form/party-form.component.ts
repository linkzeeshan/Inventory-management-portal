import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-party-form',
  templateUrl: './party-form.component.html',
  styleUrls: ['./party-form.component.scss']
})
export class PartyFormComponent implements OnInit {
  @Input() party: any = null;
  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  form!: FormGroup;
  typeOptions = [
    { label: 'Buyer', value: 'Buyer' },
    { label: 'Supplier', value: 'Supplier' }
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      type: ['Buyer', Validators.required],
      contactPerson: [''],
      phone: [''],
      email: ['', Validators.email],
      address: ['']
    });
    if (this.party) this.form.patchValue(this.party);
  }

  onSubmit(): void {
    if (this.form.valid) this.save.emit(this.form.value);
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
