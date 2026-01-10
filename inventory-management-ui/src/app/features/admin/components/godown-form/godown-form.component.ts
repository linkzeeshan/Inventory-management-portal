import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-godown-form',
  templateUrl: './godown-form.component.html',
  styleUrls: ['./godown-form.component.scss']
})
export class GodownFormComponent implements OnInit {
  @Input() godown: any = null;
  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      code: ['', Validators.required],
      location: [''],
      capacity: [''],
      description: ['']
    });
    if (this.godown) this.form.patchValue(this.godown);
  }

  onSubmit(): void {
    if (this.form.valid) this.save.emit(this.form.value);
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
