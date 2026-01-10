import { Component, OnInit } from '@angular/core';
import { UsersApiService, Role } from '../../../../core/services/api/users-api.service';

@Component({
  selector: 'app-roles-list',
  templateUrl: './roles-list.component.html',
  styleUrls: ['./roles-list.component.scss']
})
export class RolesListComponent implements OnInit {
  roles: Role[] = [];
  loading = false;
  showDialog = false;
  selectedRole: Role | null = null;
  
  roleForm = {
    name: ''
  };

  constructor(private usersApiService: UsersApiService) {}

  ngOnInit(): void {
    this.loadRoles();
  }

  loadRoles(): void {
    this.loading = true;
    // Mock data for now
    this.roles = [
      { id: 1, name: 'Admin', userCount: 2, createdOn: new Date('2023-01-15') },
      { id: 2, name: 'Manager', userCount: 3, createdOn: new Date('2023-02-20') },
      { id: 3, name: 'Finance Manager', userCount: 1, createdOn: new Date('2023-03-10') },
      { id: 4, name: 'Warehouse Staff', userCount: 1, createdOn: new Date('2023-04-05') },
      { id: 5, name: 'Sales', userCount: 1, createdOn: new Date('2023-05-12') },
      { id: 6, name: 'Viewer', userCount: 1, createdOn: new Date('2023-06-18') }
    ];
    this.loading = false;
  }

  createNew(): void {
    this.selectedRole = null;
    this.roleForm = { name: '' };
    this.showDialog = true;
  }

  editRole(role: Role): void {
    this.selectedRole = { ...role };
    this.roleForm = { name: role.name };
    this.showDialog = true;
  }

  deleteRole(role: Role): void {
    if (role.userCount && role.userCount > 0) {
      alert(`Cannot delete role "${role.name}" because it has ${role.userCount} assigned user(s). Please remove all users from this role first.`);
      return;
    }

    if (confirm(`Are you sure you want to delete the role "${role.name}"? This action cannot be undone.`)) {
      const index = this.roles.findIndex(r => r.id === role.id);
      if (index !== -1) {
        this.roles.splice(index, 1);
      }
      // Call API: this.usersApiService.deleteRole(role.id).subscribe(...)
    }
  }

  saveRole(): void {
    if (!this.roleForm.name || this.roleForm.name.trim().length === 0) {
      alert('Role name is required');
      return;
    }

    if (this.selectedRole?.id) {
      // Update existing role
      const index = this.roles.findIndex(r => r.id === this.selectedRole!.id);
      if (index !== -1) {
        this.roles[index] = {
          ...this.roles[index],
          name: this.roleForm.name
        };
      }
      // Call API: this.usersApiService.updateRole(this.selectedRole.id, { name: this.roleForm.name }).subscribe(...)
    } else {
      // Create new role
      const newRole: Role = {
        id: this.roles.length + 1,
        name: this.roleForm.name,
        userCount: 0,
        createdOn: new Date()
      };
      this.roles.push(newRole);
      // Call API: this.usersApiService.createRole({ name: this.roleForm.name }).subscribe(...)
    }

    this.closeDialog();
  }

  closeDialog(): void {
    this.showDialog = false;
    this.selectedRole = null;
    this.roleForm = { name: '' };
  }

  viewRoleUsers(role: Role): void {
    alert(`View users with role "${role.name}" - This will show a list of ${role.userCount} user(s)`);
    // Navigate to users list with role filter or show a dialog
  }
}
