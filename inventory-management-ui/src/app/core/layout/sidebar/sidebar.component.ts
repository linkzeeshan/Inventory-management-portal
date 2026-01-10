import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { User, UserRole } from '../../services/auth.service';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
  roles?: UserRole[];
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  @Input() collapsed = false;
  @Input() currentUser: User | null = null;
  @Output() toggleSidebar = new EventEmitter<void>();

  menuItems: MenuItem[] = [
    {
      label: 'Dashboard',
      icon: 'pi pi-home',
      route: '/dashboard'
    },
    {
      label: 'Booking',
      icon: 'pi pi-calendar',
      route: '/bookings'
    },
    {
      label: 'Stock',
      icon: 'pi pi-box',
      route: '/stock'
    },
    {
      label: 'Delivery Orders',
      icon: 'pi pi-truck',
      route: '/delivery-orders'
    },
    {
      label: 'Billing',
      icon: 'pi pi-file',
      route: '/invoices'
    },
    {
      label: 'Users',
      icon: 'pi pi-users',
      route: '/admin/users',
      roles: [UserRole.Admin]
    },
    {
      label: 'Master Data',
      icon: 'pi pi-database',
      route: '/master-data',
      roles: [UserRole.Admin]
    }
  ];

  constructor(private router: Router) {}

  isActive(route: string): boolean {
    return this.router.url.startsWith(route);
  }

  canAccessMenuItem(item: MenuItem): boolean {
    if (!item.roles || item.roles.length === 0) {
      return true;
    }
    return item.roles.includes(this.currentUser?.role as UserRole);
  }

  onToggle(): void {
    this.toggleSidebar.emit();
  }
}
