// users-list.component.ts
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, combineLatest, debounceTime, distinctUntilChanged, finalize, map, startWith, takeUntil } from 'rxjs';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { Menu } from 'primeng/menu';
import { UsersApiService } from '../../../../core/services/api/users-api.service';
import { PageRequest } from '../../../../shared/models/table.model';

type StatusFilter = 'active' | 'inactive' | 'locked' | null;

interface SelectOption {
  label: string;
  value: string | null;
}

interface UserListItemVM {
  id: string;
  name: string;
  email: string;
  username: string;
  department?: string | null;
  roles: string[];
  isActive: boolean;
  isLocked: boolean;
  phoneNumber?: string | null;
  lastLogin?: string | Date | null;
  createdOn?: string | Date | null;
}

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.scss'],
  providers: [ConfirmationService, MessageService]
})
export class UsersListComponent implements OnInit, OnDestroy {
  @ViewChild('rowMenu') rowMenu!: Menu;

  // Data
  users: UserListItemVM[] = [];
  loading = false;
  totalRecords = 0;

  // PrimeNG table state
  page = 1;
  pageSize = 10;
  first = 0;
  sortField = 'username';
  sortOrder: 'asc' | 'desc' = 'asc';

  // Filters
  searchControl = new FormControl<string>('', { nonNullable: true });
  statusFilter: StatusFilter = null;
  roleFilter: string[] = [];
  departmentFilter: string | null = null;

  statusOptions: SelectOption[] = [
    { label: 'All', value: null },
    { label: 'Active', value: 'active' },
    { label: 'Inactive', value: 'inactive' },
    { label: 'Locked', value: 'locked' }
  ];

  roleOptions: { label: string; value: string }[] = [];
  departmentOptions: { label: string; value: string | null }[] = [
    { label: 'All Departments', value: null },
    { label: 'Operations', value: 'Operations' },
    { label: 'Finance', value: 'Finance' },
    { label: 'Warehouse', value: 'Warehouse' },
    { label: 'Sales', value: 'Sales' },
    { label: 'IT', value: 'IT' }
  ];

  // Drawer
  showUserDrawer = false;
  selectedUserForDrawer: UserListItemVM | null = null;

  // Password reset dialog
  showPasswordDialog = false;
  passwordSubmitting = false;
  selectedUserForPassword: UserListItemVM | null = null;
  passwordForm = {
    newPassword: '',
    confirmPassword: '',
    requireChange: false
  };

  // Role dialog
  showRoleDialog = false;
  roleSubmitting = false;
  selectedUserForRoles: UserListItemVM | null = null;
  roleEditModel: string[] = [];

  // Row actions menu
  rowMenuItems: MenuItem[] = [];
  private menuUser: UserListItemVM | null = null;

  // Internal
  private destroy$ = new Subject<void>();
  private refresh$ = new Subject<void>();

  constructor(
    private router: Router,
    private usersApiService: UsersApiService,
    private confirm: ConfirmationService,
    private toast: MessageService
  ) {}

  ngOnInit(): void {
    this.loadRoleOptions();

    // Trigger reload on search changes (debounced)
    const search$ = this.searchControl.valueChanges.pipe(
      startWith(this.searchControl.value),
      debounceTime(400),
      map(v => (v || '').trim()),
      distinctUntilChanged()
    );

    // Trigger reload on filter changes (immediate; we serialize to dedupe)
    const filters$ = combineLatest([
      search$,
      this.refresh$.pipe(startWith<void>(undefined))
    ]).pipe(
      map(([search]) => JSON.stringify({
        search,
        status: this.statusFilter,
        roles: [...this.roleFilter].sort(),
        dept: this.departmentFilter,
        page: this.page,
        pageSize: this.pageSize,
        sortField: this.sortField,
        sortOrder: this.sortOrder
      })),
      distinctUntilChanged()
    );

    filters$.pipe(takeUntil(this.destroy$)).subscribe(() => {
     // this.loadUsers();
    });

    // Initial load
    this.refresh$.next();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // PrimeNG lazy load handler (paging/sorting)
  onLazyLoad(event: any): void {
    // paging
    const rows = event?.rows ?? this.pageSize;
    const first = event?.first ?? 0;

    this.pageSize = rows;
    this.first = first;
    this.page = Math.floor(first / rows) + 1;

    // sorting
    if (event?.sortField) {
      this.sortField = event.sortField;
      this.sortOrder = event.sortOrder === 1 ? 'asc' : 'desc';
    }

    this.refresh$.next();
  }

  // Filter changes
  setStatus(status: StatusFilter): void {
    this.statusFilter = status;
    this.resetToFirstPage();
    this.refresh$.next();
  }

  onRoleFilterChange(): void {
    this.resetToFirstPage();
    this.refresh$.next();
  }

  onDepartmentFilterChange(): void {
    this.resetToFirstPage();
    this.refresh$.next();
  }

  clearFilters(): void {
    this.searchControl.setValue('');
    this.statusFilter = null;
    this.roleFilter = [];
    this.departmentFilter = null;
    this.resetToFirstPage();
    this.refresh$.next();
  }

  private resetToFirstPage(): void {
    this.page = 1;
    this.first = 0;
  }

  // Data load
  loadUsers(): void {
    if (this.loading) return;

    this.loading = true;

    const pageRequest: PageRequest = {
      page: this.page,
      pageSize: this.pageSize,
      sortField: this.sortField,
      sortOrder: this.sortOrder
    };

    const filters: any = {};
    const search = (this.searchControl.value || '').trim();
    if (search) filters.search = search;

    if (this.statusFilter === 'active') {
      filters.isActive = true;
      filters.isLocked = false;
    } else if (this.statusFilter === 'inactive') {
      filters.isActive = false;
    } else if (this.statusFilter === 'locked') {
      filters.isLocked = true;
    }

    if (this.roleFilter?.length) {
      filters.roles = this.roleFilter.join(',');
    }

    if (this.departmentFilter) {
      filters.department = this.departmentFilter;
    }

    this.usersApiService.getUsers(pageRequest, filters)
      .pipe(
        finalize(() => this.loading = false),
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: (response) => {
          this.users = response.items.map(user => ({
            id: String(user.id),
            name: user.fullName || `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username,
            email: user.email,
            username: user.username,
            department: user.department,
            roles: user.roles,
            isActive: user.isActive,
            isLocked: user.isLocked,
            phoneNumber: user.phoneNumber,
            lastLogin: user.lastLogin,
            createdOn: user.createdOn
          }));
          this.totalRecords = response.total;
        },
        error: (err) => {
          console.error('Failed to load users:', err);
          this.toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to load users' });
          this.users = [];
          this.totalRecords = 0;
        }
      });
  }

  loadRoleOptions(): void {
    this.usersApiService.getRoles()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (roles) => {
          this.roleOptions = roles.map(r => ({ label: r.name, value: r.name }));
        },
        error: () => {
          this.roleOptions = [
            { label: 'Admin', value: 'Admin' },
            { label: 'Manager', value: 'Manager' },
            { label: 'User', value: 'User' }
          ];
        }
      });
  }

  // Row menu actions
  openRowMenu(event: Event, user: UserListItemVM): void {
    this.menuUser = user;
    this.rowMenuItems = [
      {
        label: 'View Details',
        icon: 'pi pi-eye',
        command: () => this.viewUser(user)
      },
      {
        label: 'Edit',
        icon: 'pi pi-pencil',
        command: () => this.editUser(user)
      },
      {
        label: 'Reset Password',
        icon: 'pi pi-key',
        command: () => this.resetPassword(user)
      },
      {
        label: 'Assign Roles',
        icon: 'pi pi-users',
        command: () => this.assignRoles(user)
      },
      { separator: true },
      {
        label: user.isLocked ? 'Unlock' : 'Lock',
        icon: user.isLocked ? 'pi pi-unlock' : 'pi pi-lock',
        command: () => user.isLocked ? this.unlockUser(user) : this.lockUser(user)
      },
      {
        label: user.isActive ? 'Deactivate' : 'Activate',
        icon: user.isActive ? 'pi pi-times' : 'pi pi-check',
        command: () => this.toggleUserStatus(user)
      },
      { separator: true },
      {
        label: 'Delete',
        icon: 'pi pi-trash',
        styleClass: 'text-red-500',
        command: () => this.deleteUser(user)
      }
    ];
    this.rowMenu.toggle(event);
  }

  // User actions
  viewUser(user: UserListItemVM): void {
    this.selectedUserForDrawer = user;
    this.showUserDrawer = true;
  }

  editUser(user: UserListItemVM): void {
    this.router.navigate(['/admin/users/edit', user.id]);
  }

  createNew(): void {
    this.router.navigate(['/admin/users/create']);
  }

  exportUsers(): void {
    this.toast.add({ severity: 'info', summary: 'Export', detail: 'Export functionality coming soon' });
  }

  // Password reset
  resetPassword(user: UserListItemVM): void {
    this.selectedUserForPassword = user;
    this.passwordForm = { newPassword: '', confirmPassword: '', requireChange: false };
    this.showPasswordDialog = true;
  }

  get passwordTooShort(): boolean {
    return this.passwordForm.newPassword.length > 0 && this.passwordForm.newPassword.length < 6;
  }

  get passwordMismatch(): boolean {
    return this.passwordForm.confirmPassword.length > 0 && 
           this.passwordForm.newPassword !== this.passwordForm.confirmPassword;
  }

  get canSubmitPasswordReset(): boolean {
    return this.passwordForm.newPassword.length >= 6 &&
           this.passwordForm.newPassword === this.passwordForm.confirmPassword;
  }

  confirmResetPassword(): void {
    if (!this.canSubmitPasswordReset || !this.selectedUserForPassword) return;

    this.passwordSubmitting = true;
    const dto = {
      userId: Number(this.selectedUserForPassword.id),
      newPassword: this.passwordForm.newPassword,
      requirePasswordChange: this.passwordForm.requireChange
    };

    this.usersApiService.resetPassword(dto)
      .pipe(
        finalize(() => this.passwordSubmitting = false),
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: () => {
          this.toast.add({ severity: 'success', summary: 'Success', detail: 'Password reset successfully' });
          this.showPasswordDialog = false;
        },
        error: () => {
          this.toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to reset password' });
        }
      });
  }

  // Role assignment
  assignRoles(user: UserListItemVM): void {
    this.selectedUserForRoles = user;
    this.roleEditModel = [...user.roles];
    this.showRoleDialog = true;
  }

  removeRoleFromEdit(role: string): void {
    const idx = this.roleEditModel.indexOf(role);
    if (idx > -1) {
      this.roleEditModel.splice(idx, 1);
    }
  }

  saveRoles(): void {
    if (!this.selectedUserForRoles) return;

    this.roleSubmitting = true;
    const dto = {
      userId: Number(this.selectedUserForRoles.id),
      roles: this.roleEditModel
    };

    this.usersApiService.assignRoles(dto)
      .pipe(
        finalize(() => this.roleSubmitting = false),
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: () => {
          this.toast.add({ severity: 'success', summary: 'Success', detail: 'Roles updated successfully' });
          this.showRoleDialog = false;
          this.refresh$.next();
        },
        error: () => {
          this.toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to update roles' });
        }
      });
  }

  // User status actions
  toggleUserStatus(user: UserListItemVM): void {
    const action = user.isActive ? 'deactivate' : 'activate';
    this.confirm.confirm({
      message: `Are you sure you want to ${action} ${user.name}?`,
      accept: () => {
        const apiCall = user.isActive 
          ? this.usersApiService.deactivateUser(Number(user.id))
          : this.usersApiService.activateUser(Number(user.id));

        apiCall.pipe(takeUntil(this.destroy$)).subscribe({
          next: () => {
            this.toast.add({ severity: 'success', summary: 'Success', detail: `User ${action}d successfully` });
            this.refresh$.next();
          },
          error: () => {
            this.toast.add({ severity: 'error', summary: 'Error', detail: `Failed to ${action} user` });
          }
        });
      }
    });
  }

  lockUser(user: UserListItemVM): void {
    this.confirm.confirm({
      message: `Lock ${user.name}? They will not be able to log in.`,
      accept: () => {
        this.usersApiService.lockUser(Number(user.id))
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: () => {
              this.toast.add({ severity: 'success', summary: 'Success', detail: 'User locked successfully' });
              this.refresh$.next();
            },
            error: () => {
              this.toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to lock user' });
            }
          });
      }
    });
  }

  unlockUser(user: UserListItemVM): void {
    this.confirm.confirm({
      message: `Unlock ${user.name}?`,
      accept: () => {
        this.usersApiService.unlockUser(Number(user.id))
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: () => {
              this.toast.add({ severity: 'success', summary: 'Success', detail: 'User unlocked successfully' });
              this.refresh$.next();
            },
            error: () => {
              this.toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to unlock user' });
            }
          });
      }
    });
  }

  deleteUser(user: UserListItemVM): void {
    this.confirm.confirm({
      message: `Delete ${user.name}? This action cannot be undone.`,
      header: 'Confirm Delete',
      icon: 'pi pi-exclamation-triangle',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.usersApiService.deleteUser(Number(user.id))
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: () => {
              this.toast.add({ severity: 'success', summary: 'Success', detail: 'User deleted successfully' });
              this.refresh$.next();
            },
            error: () => {
              this.toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to delete user' });
            }
          });
      }
    });
  }
}
