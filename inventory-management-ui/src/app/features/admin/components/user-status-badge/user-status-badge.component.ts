import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-user-status-badge',
  template: `
    <p-tag [value]="getStatusLabel()" 
           [severity]="getStatusSeverity()"
           [icon]="getStatusIcon()">
    </p-tag>
  `,
  styles: []
})
export class UserStatusBadgeComponent {
  @Input() isActive: boolean = true;
  @Input() isLocked: boolean = false;

  getStatusLabel(): string {
    if (this.isLocked) return 'Locked';
    return this.isActive ? 'Active' : 'Inactive';
  }

  getStatusSeverity(): 'success' | 'danger' | 'warning' | 'info' | 'secondary' | 'contrast' | undefined {
    if (this.isLocked) return 'danger';
    return this.isActive ? 'success' : 'secondary';
  }

  getStatusIcon(): string {
    if (this.isLocked) return 'pi pi-lock';
    return this.isActive ? 'pi pi-check-circle' : 'pi pi-times-circle';
  }
}
