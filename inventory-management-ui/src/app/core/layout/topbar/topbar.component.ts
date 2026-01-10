import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../../services/auth.service';

@Component({
  selector: 'app-topbar',
  templateUrl: './topbar.component.html',
  styleUrls: ['./topbar.component.scss']
})
export class TopbarComponent {
  @Input() currentUser: User | null = null;
  @Output() toggleSidebar = new EventEmitter<void>();
  @Output() logout = new EventEmitter<void>();

  pageTitle = 'Dashboard';

  constructor(private router: Router) {
    this.updatePageTitle();
  }

  private updatePageTitle(): void {
    this.router.events.subscribe(() => {
      const url = this.router.url;
      if (url.includes('/dashboard')) this.pageTitle = 'Dashboard';
      else if (url.includes('/bookings')) this.pageTitle = 'Bookings';
      else if (url.includes('/stock')) this.pageTitle = 'Stock Management';
      else if (url.includes('/delivery-orders')) this.pageTitle = 'Delivery Orders';
      else if (url.includes('/invoices')) this.pageTitle = 'Invoices';
      else if (url.includes('/master-data')) this.pageTitle = 'Master Data';
    });
  }

  onToggleSidebar(): void {
    this.toggleSidebar.emit();
  }

  onLogout(): void {
    this.logout.emit();
  }
}
