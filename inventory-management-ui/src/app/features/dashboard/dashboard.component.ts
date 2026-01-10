import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, User } from '../../core/services/auth.service';
import { DashboardFacade } from './services/dashboard.facade';
import { DashboardKpis, NeedsAttentionItem } from '../../core/services/api/dashboard-api.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  kpis$ = this.dashboardFacade.kpis$;
  needsAttention$ = this.dashboardFacade.needsAttention$;
  loading$ = this.dashboardFacade.loading$;

  constructor(
    private authService: AuthService,
    private dashboardFacade: DashboardFacade,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.dashboardFacade.loadDashboard();
  }

  navigateToBookings(status?: string): void {
    const queryParams = status ? { status } : {};
    this.router.navigate(['/bookings'], { queryParams });
  }

  navigateToStock(): void {
    this.router.navigate(['/stock'], { queryParams: { inHandOnly: true } });
  }

  navigateToDeliveryOrders(): void {
    this.router.navigate(['/delivery-orders'], { queryParams: { expiringSoon: true } });
  }

  navigateToInvoices(status?: string): void {
    const queryParams = status ? { paymentStatus: status } : {};
    this.router.navigate(['/invoices'], { queryParams });
  }

  navigateToItem(item: NeedsAttentionItem): void {
    switch (item.type) {
      case 'booking':
        this.router.navigate(['/bookings'], { queryParams: { id: item.id } });
        break;
      case 'stock':
        this.router.navigate(['/stock'], { queryParams: { id: item.id } });
        break;
      case 'deliveryOrder':
        this.router.navigate(['/delivery-orders'], { queryParams: { id: item.id } });
        break;
      case 'invoice':
        this.router.navigate(['/invoices'], { queryParams: { id: item.id } });
        break;
    }
  }

  getPriorityColor(priority: string): 'success' | 'secondary' | 'info' | 'warning' | 'danger' | 'contrast' {
    switch (priority) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'info';
      default: return 'secondary';
    }
  }

  getTimeOfDay(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'morning';
    if (hour < 18) return 'afternoon';
    return 'evening';
  }
}
