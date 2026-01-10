# App Shell Layout - Monday.com Style

## 🎨 Main Layout Components

---

## 1. App Shell Component

### `core/layout/app-shell/app-shell.component.ts`
```typescript
import { Component, OnInit } from '@angular/core';
import { LoadingService } from '../../services/loading.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-shell',
  templateUrl: './app-shell.component.html',
  styleUrls: ['./app-shell.component.scss']
})
export class AppShellComponent implements OnInit {
  sidebarCollapsed = false;
  loading$: Observable<boolean>;

  constructor(private loadingService: LoadingService) {
    this.loading$ = this.loadingService.loading$;
  }

  ngOnInit(): void {
    // Check screen size on init
    this.checkScreenSize();
    window.addEventListener('resize', () => this.checkScreenSize());
  }

  private checkScreenSize(): void {
    this.sidebarCollapsed = window.innerWidth < 1024;
  }

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }
}
```

### `core/layout/app-shell/app-shell.component.html`
```html
<div class="app-shell" [class.sidebar-collapsed]="sidebarCollapsed">
  <!-- Global loading indicator -->
  <div class="global-loading" *ngIf="loading$ | async">
    <p-progressBar mode="indeterminate" [style]="{ height: '3px' }"></p-progressBar>
  </div>

  <!-- Sidebar -->
  <app-sidebar
    [collapsed]="sidebarCollapsed"
    (toggleSidebar)="toggleSidebar()">
  </app-sidebar>

  <!-- Main content area -->
  <div class="main-content">
    <!-- Topbar -->
    <app-topbar (toggleSidebar)="toggleSidebar()"></app-topbar>

    <!-- Page content -->
    <div class="content-container">
      <router-outlet></router-outlet>
    </div>
  </div>

  <!-- Toast notifications -->
  <p-toast position="top-right" [baseZIndex]="5000"></p-toast>
</div>
```

### `core/layout/app-shell/app-shell.component.scss`
```scss
@import 'assets/styles/variables';
@import 'assets/styles/breakpoints';

.app-shell {
  display: flex;
  min-height: 100vh;
  background: $gray-50;
  position: relative;
}

.global-loading {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9999;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-left: 280px;
  transition: margin-left 0.3s ease;
  
  @include mobile {
    margin-left: 0;
  }
}

.sidebar-collapsed .main-content {
  margin-left: 80px;
  
  @include mobile {
    margin-left: 0;
  }
}

.content-container {
  flex: 1;
  padding: $spacing-lg;
  max-width: 1600px;
  width: 100%;
  margin: 0 auto;
  
  @include mobile {
    padding: $spacing-md;
  }
}
```

---

## 2. Sidebar Component

### `core/layout/sidebar/sidebar.component.ts`
```typescript
import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService, UserRole } from '../../services/auth.service';
import { PermissionsService } from '../../services/permissions.service';

export interface MenuItem {
  label: string;
  icon: string;
  route?: string;
  command?: () => void;
  visible?: boolean;
  badge?: string;
  badgeClass?: string;
  children?: MenuItem[];
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  @Input() collapsed = false;
  @Output() toggleSidebar = new EventEmitter<void>();

  menuItems: MenuItem[] = [];
  activeRoute = '';
  mobileMenuOpen = false;

  constructor(
    private router: Router,
    private authService: AuthService,
    private permissionsService: PermissionsService
  ) {
    // Track active route
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.activeRoute = event.url;
      });
  }

  ngOnInit(): void {
    this.buildMenu();
  }

  private buildMenu(): void {
    this.menuItems = [
      {
        label: 'Dashboard',
        icon: 'pi pi-home',
        route: '/dashboard',
        visible: true
      },
      {
        label: 'Bookings',
        icon: 'pi pi-calendar',
        route: '/bookings',
        visible: this.permissionsService.canView('bookings')
      },
      {
        label: 'Stock',
        icon: 'pi pi-box',
        route: '/stock',
        visible: this.permissionsService.canView('stock')
      },
      {
        label: 'Delivery Orders',
        icon: 'pi pi-truck',
        route: '/delivery-orders',
        visible: this.permissionsService.canView('delivery-orders')
      },
      {
        label: 'Invoices',
        icon: 'pi pi-file',
        route: '/invoices',
        visible: this.permissionsService.canView('invoices')
      },
      {
        label: 'Admin',
        icon: 'pi pi-cog',
        visible: this.authService.hasRole(UserRole.Admin),
        children: [
          {
            label: 'Users',
            icon: 'pi pi-users',
            route: '/admin/users',
            visible: true
          },
          {
            label: 'Master Data',
            icon: 'pi pi-database',
            route: '/admin/master-data',
            visible: true
          }
        ]
      }
    ].filter(item => item.visible !== false);
  }

  navigate(item: MenuItem): void {
    if (item.route) {
      this.router.navigate([item.route]);
      if (window.innerWidth < 1024) {
        this.mobileMenuOpen = false;
      }
    } else if (item.command) {
      item.command();
    }
  }

  isActive(route?: string): boolean {
    if (!route) return false;
    return this.activeRoute.startsWith(route);
  }

  toggle(): void {
    this.toggleSidebar.emit();
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
}
```

### `core/layout/sidebar/sidebar.component.html`
```html
<div class="sidebar" [class.collapsed]="collapsed" [class.mobile-open]="mobileMenuOpen">
  <!-- Logo -->
  <div class="sidebar-header">
    <div class="logo">
      <i class="pi pi-box" *ngIf="!collapsed"></i>
      <span class="logo-text" *ngIf="!collapsed">Inventory</span>
      <i class="pi pi-box" *ngIf="collapsed"></i>
    </div>
  </div>

  <!-- Menu items -->
  <nav class="sidebar-nav">
    <ul class="menu-list">
      <li *ngFor="let item of menuItems" class="menu-item">
        <!-- Parent item without children -->
        <a
          *ngIf="!item.children"
          class="menu-link"
          [class.active]="isActive(item.route)"
          (click)="navigate(item)">
          <i [class]="item.icon" class="menu-icon"></i>
          <span class="menu-label" *ngIf="!collapsed">{{ item.label }}</span>
          <span class="menu-badge" *ngIf="item.badge && !collapsed" [class]="item.badgeClass">
            {{ item.badge }}
          </span>
        </a>

        <!-- Parent item with children -->
        <div *ngIf="item.children" class="menu-group">
          <div class="menu-link menu-parent" [class.active]="isActive(item.route)">
            <i [class]="item.icon" class="menu-icon"></i>
            <span class="menu-label" *ngIf="!collapsed">{{ item.label }}</span>
            <i class="pi pi-chevron-down menu-arrow" *ngIf="!collapsed"></i>
          </div>
          
          <ul class="submenu" *ngIf="!collapsed">
            <li *ngFor="let child of item.children" class="submenu-item">
              <a
                class="submenu-link"
                [class.active]="isActive(child.route)"
                (click)="navigate(child)">
                <i [class]="child.icon" class="submenu-icon"></i>
                <span class="submenu-label">{{ child.label }}</span>
              </a>
            </li>
          </ul>
        </div>
      </li>
    </ul>
  </nav>

  <!-- Collapse toggle (desktop only) -->
  <div class="sidebar-footer" *ngIf="!mobileMenuOpen">
    <button
      pButton
      type="button"
      [icon]="collapsed ? 'pi pi-angle-right' : 'pi pi-angle-left'"
      class="p-button-text collapse-button"
      (click)="toggle()"
      pTooltip="Toggle sidebar"
      [tooltipPosition]="collapsed ? 'right' : 'top'">
    </button>
  </div>
</div>

<!-- Mobile overlay -->
<div class="sidebar-overlay" *ngIf="mobileMenuOpen" (click)="toggleMobileMenu()"></div>
```

### `core/layout/sidebar/sidebar.component.scss`
```scss
@import 'assets/styles/variables';
@import 'assets/styles/breakpoints';

.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  width: 280px;
  background: white;
  border-right: 1px solid $gray-200;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  z-index: $z-fixed;
  
  &.collapsed {
    width: 80px;
    
    .menu-label,
    .menu-badge,
    .menu-arrow,
    .submenu {
      display: none;
    }
    
    .menu-link {
      justify-content: center;
    }
  }
  
  @include mobile {
    transform: translateX(-100%);
    box-shadow: none;
    
    &.mobile-open {
      transform: translateX(0);
      box-shadow: $shadow-xl;
    }
  }
}

.sidebar-header {
  padding: $spacing-lg;
  border-bottom: 1px solid $gray-200;
  
  .logo {
    display: flex;
    align-items: center;
    gap: $spacing-md;
    font-size: $font-size-xl;
    font-weight: 700;
    color: $primary-color;
    
    i {
      font-size: 28px;
    }
  }
}

.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: $spacing-md 0;
}

.menu-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.menu-item {
  margin-bottom: $spacing-xs;
}

.menu-link {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  padding: $spacing-md $spacing-lg;
  color: $gray-400;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  
  &:hover {
    background: $gray-50;
    color: $gray-500;
  }
  
  &.active {
    background: rgba($primary-color, 0.1);
    color: $primary-color;
    font-weight: 600;
    
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 4px;
      background: $primary-color;
      border-radius: 0 4px 4px 0;
    }
  }
  
  .menu-icon {
    font-size: 20px;
    min-width: 20px;
  }
  
  .menu-label {
    flex: 1;
    font-size: $font-size-sm;
  }
  
  .menu-badge {
    padding: 2px 8px;
    border-radius: $radius-full;
    font-size: $font-size-xs;
    font-weight: 600;
    background: $danger-color;
    color: white;
  }
  
  .menu-arrow {
    font-size: 12px;
    transition: transform 0.2s ease;
  }
}

.menu-parent {
  cursor: default;
  
  &:hover {
    background: transparent;
  }
}

.submenu {
  list-style: none;
  padding: 0;
  margin: 0;
  padding-left: $spacing-xl;
}

.submenu-item {
  margin-bottom: $spacing-xs;
}

.submenu-link {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-sm $spacing-lg;
  color: $gray-400;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: $radius-md;
  margin: 0 $spacing-md;
  
  &:hover {
    background: $gray-50;
    color: $gray-500;
  }
  
  &.active {
    background: rgba($primary-color, 0.1);
    color: $primary-color;
    font-weight: 600;
  }
  
  .submenu-icon {
    font-size: 16px;
    min-width: 16px;
  }
  
  .submenu-label {
    font-size: $font-size-sm;
  }
}

.sidebar-footer {
  padding: $spacing-md;
  border-top: 1px solid $gray-200;
  
  .collapse-button {
    width: 100%;
    justify-content: center;
  }
}

.sidebar-overlay {
  display: none;
  
  @include mobile {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: $z-fixed - 1;
  }
}
```

---

## 3. Topbar Component

### `core/layout/topbar/topbar.component.ts`
```typescript
import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { filter, map } from 'rxjs/operators';
import { AuthService, User } from '../../services/auth.service';
import { Observable } from 'rxjs';

export interface Breadcrumb {
  label: string;
  url?: string;
}

@Component({
  selector: 'app-topbar',
  templateUrl: './topbar.component.html',
  styleUrls: ['./topbar.component.scss']
})
export class TopbarComponent implements OnInit {
  @Output() toggleSidebar = new EventEmitter<void>();

  currentUser$: Observable<User | null>;
  breadcrumbs: Breadcrumb[] = [];
  pageTitle = 'Dashboard';
  showQuickCreate = false;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService
  ) {
    this.currentUser$ = this.authService.currentUser$;
  }

  ngOnInit(): void {
    // Build breadcrumbs on route change
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        map(() => this.buildBreadcrumbs(this.activatedRoute.root))
      )
      .subscribe(breadcrumbs => {
        this.breadcrumbs = breadcrumbs;
        this.pageTitle = breadcrumbs[breadcrumbs.length - 1]?.label || 'Dashboard';
      });
  }

  private buildBreadcrumbs(route: ActivatedRoute, url: string = '', breadcrumbs: Breadcrumb[] = []): Breadcrumb[] {
    const children: ActivatedRoute[] = route.children;

    if (children.length === 0) {
      return breadcrumbs;
    }

    for (const child of children) {
      const routeURL: string = child.snapshot.url.map(segment => segment.path).join('/');
      if (routeURL !== '') {
        url += `/${routeURL}`;
      }

      const label = child.snapshot.data['breadcrumb'];
      if (label) {
        breadcrumbs.push({ label, url });
      }

      return this.buildBreadcrumbs(child, url, breadcrumbs);
    }

    return breadcrumbs;
  }

  toggleSidebarMenu(): void {
    this.toggleSidebar.emit();
  }

  toggleQuickCreate(): void {
    this.showQuickCreate = !this.showQuickCreate;
  }

  quickCreate(type: string): void {
    this.router.navigate([`/${type}/create`]);
    this.showQuickCreate = false;
  }

  logout(): void {
    this.authService.logout();
  }

  navigateToProfile(): void {
    this.router.navigate(['/profile']);
  }

  navigateToSettings(): void {
    this.router.navigate(['/settings']);
  }
}
```

### `core/layout/topbar/topbar.component.html`
```html
<div class="topbar">
  <!-- Left section -->
  <div class="topbar-left">
    <!-- Mobile menu toggle -->
    <button
      pButton
      type="button"
      icon="pi pi-bars"
      class="p-button-text mobile-menu-toggle"
      (click)="toggleSidebarMenu()">
    </button>

    <!-- Page title and breadcrumbs -->
    <div class="page-info">
      <h1 class="page-title">{{ pageTitle }}</h1>
      <nav class="breadcrumbs" *ngIf="breadcrumbs.length > 0">
        <a
          *ngFor="let crumb of breadcrumbs; let last = last"
          [routerLink]="crumb.url"
          [class.active]="last"
          class="breadcrumb-item">
          {{ crumb.label }}
          <i class="pi pi-angle-right" *ngIf="!last"></i>
        </a>
      </nav>
    </div>
  </div>

  <!-- Right section -->
  <div class="topbar-right">
    <!-- Quick create button -->
    <div class="quick-create">
      <button
        pButton
        type="button"
        label="Quick Create"
        icon="pi pi-plus"
        class="p-button-primary"
        (click)="toggleQuickCreate()">
      </button>
      
      <div class="quick-create-menu" *ngIf="showQuickCreate">
        <button
          pButton
          type="button"
          label="New Booking"
          icon="pi pi-calendar"
          class="p-button-text"
          (click)="quickCreate('bookings')">
        </button>
        <button
          pButton
          type="button"
          label="New Stock Lot"
          icon="pi pi-box"
          class="p-button-text"
          (click)="quickCreate('stock')">
        </button>
        <button
          pButton
          type="button"
          label="New Delivery Order"
          icon="pi pi-truck"
          class="p-button-text"
          (click)="quickCreate('delivery-orders')">
        </button>
        <button
          pButton
          type="button"
          label="New Invoice"
          icon="pi pi-file"
          class="p-button-text"
          (click)="quickCreate('invoices')">
        </button>
      </div>
    </div>

    <!-- Notifications (placeholder) -->
    <button
      pButton
      type="button"
      icon="pi pi-bell"
      class="p-button-text p-button-rounded"
      pBadge
      value="3"
      severity="danger">
    </button>

    <!-- User menu -->
    <div class="user-menu" *ngIf="currentUser$ | async as user">
      <button
        pButton
        type="button"
        [label]="user.fullName"
        icon="pi pi-user"
        class="p-button-text user-button"
        (click)="menu.toggle($event)">
      </button>
      
      <p-menu #menu [popup]="true" [model]="[
        {
          label: user.fullName,
          items: [
            {
              label: 'Profile',
              icon: 'pi pi-user',
              command: () => navigateToProfile()
            },
            {
              label: 'Settings',
              icon: 'pi pi-cog',
              command: () => navigateToSettings()
            },
            {
              separator: true
            },
            {
              label: 'Logout',
              icon: 'pi pi-sign-out',
              command: () => logout()
            }
          ]
        }
      ]"></p-menu>
    </div>
  </div>
</div>
```

### `core/layout/topbar/topbar.component.scss`
```scss
@import 'assets/styles/variables';
@import 'assets/styles/breakpoints';

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: $spacing-md $spacing-lg;
  background: white;
  border-bottom: 1px solid $gray-200;
  position: sticky;
  top: 0;
  z-index: $z-sticky;
  
  @include mobile {
    padding: $spacing-sm $spacing-md;
  }
}

.topbar-left {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  flex: 1;
  
  .mobile-menu-toggle {
    display: none;
    
    @include mobile {
      display: flex;
    }
  }
}

.page-info {
  .page-title {
    font-size: $font-size-xl;
    font-weight: 600;
    color: $gray-500;
    margin: 0;
    
    @include mobile {
      font-size: $font-size-lg;
    }
  }
  
  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: $spacing-xs;
    margin-top: $spacing-xs;
    
    @include mobile {
      display: none;
    }
  }
  
  .breadcrumb-item {
    display: flex;
    align-items: center;
    gap: $spacing-xs;
    font-size: $font-size-sm;
    color: $gray-400;
    text-decoration: none;
    transition: color 0.2s ease;
    
    &:hover:not(.active) {
      color: $primary-color;
    }
    
    &.active {
      color: $gray-500;
      font-weight: 500;
    }
    
    i {
      font-size: 10px;
    }
  }
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: $spacing-md;
}

.quick-create {
  position: relative;
  
  @include mobile {
    .p-button-label {
      display: none;
    }
  }
  
  .quick-create-menu {
    position: absolute;
    top: 100%;
    right: 0;
    margin-top: $spacing-sm;
    background: white;
    border-radius: $radius-lg;
    box-shadow: $shadow-lg;
    padding: $spacing-sm;
    min-width: 200px;
    z-index: $z-dropdown;
    
    button {
      width: 100%;
      justify-content: flex-start;
      margin-bottom: $spacing-xs;
      
      &:last-child {
        margin-bottom: 0;
      }
    }
  }
}

.user-menu {
  .user-button {
    @include mobile {
      .p-button-label {
        display: none;
      }
    }
  }
}
```

---

## 📦 Core Module Configuration

### `core/core.module.ts`
```typescript
import { NgModule, Optional, SkipSelf } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { RouterModule } from '@angular/router';

// PrimeNG
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { BadgeModule } from 'primeng/badge';
import { TooltipModule } from 'primeng/tooltip';
import { ToastModule } from 'primeng/toast';
import { ProgressBarModule } from 'primeng/progressbar';
import { MessageService } from 'primeng/api';

// Components
import { AppShellComponent } from './layout/app-shell/app-shell.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { TopbarComponent } from './layout/topbar/topbar.component';

// Interceptors
import { AuthInterceptor } from './interceptors/auth.interceptor';
import { ErrorInterceptor } from './interceptors/error.interceptor';
import { LoadingInterceptor } from './interceptors/loading.interceptor';

@NgModule({
  declarations: [
    AppShellComponent,
    SidebarComponent,
    TopbarComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ButtonModule,
    MenuModule,
    BadgeModule,
    TooltipModule,
    ToastModule,
    ProgressBarModule
  ],
  providers: [
    MessageService,
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: LoadingInterceptor, multi: true }
  ],
  exports: [
    AppShellComponent,
    SidebarComponent,
    TopbarComponent
  ]
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parentModule: CoreModule) {
    if (parentModule) {
      throw new Error('CoreModule is already loaded. Import it in the AppModule only');
    }
  }
}
```

---

## ✅ Core Infrastructure Complete!

You now have:
- ✅ **Auth Service** - JWT authentication with token management
- ✅ **Session Service** - Idle timeout tracking
- ✅ **Permissions Service** - RBAC with permission matrix
- ✅ **Notification Service** - Toast notifications
- ✅ **Auth Guard** - Route protection
- ✅ **Role Guard** - Role-based route access
- ✅ **Auth Interceptor** - JWT token injection
- ✅ **Error Interceptor** - Global error handling
- ✅ **Loading Interceptor** - Loading state management
- ✅ **Has Permission Directive** - UI element visibility
- ✅ **App Shell** - Main layout wrapper
- ✅ **Sidebar** - Collapsible, role-aware navigation
- ✅ **Topbar** - Breadcrumbs, quick actions, user menu

## 📋 Next Steps

Ready to implement:
1. **Remaining Shared Components** (KPI Card, Empty State, Loading Skeleton, Form Section, Confirm Dialog)
2. **Feature Modules** (Dashboard, Bookings, Stock, DO, Invoices, Admin)

Which would you like me to create next?
