import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-company-form',
  templateUrl: './company-form.component.html',
  styleUrls: ['./company-form.component.scss']
})
export class CompanyFormComponent implements OnInit {
  @Input() company: any = null;
  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      code: ['', Validators.required],
      address: [''],
      city: [''],
      state: [''],
      pincode: [''],
      gstin: ['']
    });
    if (this.company) this.form.patchValue(this.company);
  }

  onSubmit(): void {
    if (this.form.valid) this.save.emit(this.form.value);
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
