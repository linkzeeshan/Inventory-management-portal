import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent {
  adminCards = [
    { title: 'Users', icon: 'pi pi-users', route: '/admin/users', color: '#0073ea' },
    { title: 'Companies', icon: 'pi pi-building', route: '/admin/companies', color: '#00c875' },
    { title: 'Parties', icon: 'pi pi-briefcase', route: '/admin/parties', color: '#fdab3d' },
    { title: 'Items', icon: 'pi pi-box', route: '/admin/items', color: '#e2445c' },
    { title: 'Godowns', icon: 'pi pi-warehouse', route: '/admin/godowns', color: '#a25ddc' }
  ];

  constructor(private router: Router) {}

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }
}
