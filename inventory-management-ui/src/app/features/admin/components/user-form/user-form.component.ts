import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UsersApiService } from '../../../../core/services/api/users-api.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  form!: FormGroup;
  userId: number | null = null;
  isEditMode = false;
  loading = false;
  submitting = false;
  
  roleOptions = ['Admin', 'Manager', 'Finance Manager', 'Warehouse Staff', 'Sales', 'Viewer'];
  departmentOptions = ['Operations', 'Finance', 'Warehouse', 'Sales', 'IT', 'HR'];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private usersApiService: UsersApiService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.userId = idParam ? parseInt(idParam, 10) : null;
    this.isEditMode = !!this.userId;
    
    this.initializeForm();
    
    if (this.isEditMode && this.userId) {
      this.loadUser();
    }
  }
  
  initializeForm(): void {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: [''],
      department: ['', Validators.required],
      roles: [[], Validators.required],
      isActive: [true]
    });
    
    // Add password fields only for create mode
    if (!this.isEditMode) {
      this.form.addControl('password', this.fb.control('', [Validators.required, Validators.minLength(6)]));
      this.form.addControl('confirmPassword', this.fb.control('', Validators.required));
    }
  }
  
  loadUser(): void {
    if (!this.userId) return;
    
    this.loading = true;
    this.usersApiService.getUserById(this.userId).subscribe({
      next: (user) => {
        this.form.patchValue({
          firstName: user.firstName,
          lastName: user.lastName,
          username: user.username,
          email: user.email,
          phoneNumber: user.phoneNumber,
          department: user.department,
          roles: user.roles,
          isActive: user.isActive
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading user:', error);
        alert('Failed to load user details.');
        this.loading = false;
        this.goBack();
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.markFormGroupTouched(this.form);
      return;
    }
    
    // Validate passwords match for create mode
    if (!this.isEditMode) {
      const password = this.form.get('password')?.value;
      const confirmPassword = this.form.get('confirmPassword')?.value;
      
      if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
      }
    }
    
    this.submitting = true;
    
    if (this.isEditMode && this.userId) {
      this.updateUser();
    } else {
      this.createUser();
    }
  }
  
  createUser(): void {
    const formValue = this.form.value;
    const createDto = {
      username: formValue.username,
      email: formValue.email,
      firstName: formValue.firstName,
      lastName: formValue.lastName,
      phoneNumber: formValue.phoneNumber,
      department: formValue.department,
      password: formValue.password,
      isActive: formValue.isActive,
      roles: formValue.roles
    };
    
    this.usersApiService.createUser(createDto).subscribe({
      next: () => {
        alert('User created successfully!');
        this.router.navigate(['/admin/users']);
      },
      error: (error) => {
        console.error('Error creating user:', error);
        alert('Failed to create user. Please check if username/email already exists.');
        this.submitting = false;
      }
    });
  }
  
  updateUser(): void {
    if (!this.userId) return;
    
    const formValue = this.form.value;
    const updateDto = {
      firstName: formValue.firstName,
      lastName: formValue.lastName,
      email: formValue.email,
      phoneNumber: formValue.phoneNumber,
      department: formValue.department,
      isActive: formValue.isActive
    };
    
    this.usersApiService.updateUser(this.userId, updateDto).subscribe({
      next: () => {
        // Also update roles
        this.usersApiService.assignRoles({
          userId: this.userId!,
          roles: formValue.roles
        }).subscribe({
          next: () => {
            alert('User updated successfully!');
            this.router.navigate(['/admin/users']);
          },
          error: (error) => {
            console.error('Error updating roles:', error);
            alert('User updated but failed to update roles.');
            this.submitting = false;
          }
        });
      },
      error: (error) => {
        console.error('Error updating user:', error);
        alert('Failed to update user.');
        this.submitting = false;
      }
    });
  }

  onCancel(): void {
    this.goBack();
  }
  
  goBack(): void {
    this.router.navigate(['/admin/users']);
  }
  
  markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }
  
  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }
  
  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field?.hasError('required')) return 'This field is required';
    if (field?.hasError('email')) return 'Invalid email format';
    if (field?.hasError('minlength')) {
      const minLength = field.errors?.['minlength'].requiredLength;
      return `Minimum ${minLength} characters required`;
    }
    return '';
  }
}
