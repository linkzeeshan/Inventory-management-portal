import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-item-form',
  templateUrl: './item-form.component.html',
  styleUrls: ['./item-form.component.scss']
})
export class ItemFormComponent implements OnInit {
  @Input() item: any = null;
  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  form!: FormGroup;
  categoryOptions = [
    { label: 'Raw Material', value: 'Raw Material' },
    { label: 'Finished Goods', value: 'Finished Goods' }
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      code: ['', Validators.required],
      category: ['Raw Material', Validators.required],
      unit: ['', Validators.required],
      description: ['']
    });
    if (this.item) this.form.patchValue(this.item);
  }

  onSubmit(): void {
    if (this.form.valid) this.save.emit(this.form.value);
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
