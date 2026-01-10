# Angular Implementation Plan - Monday.com Style

## 🎨 Vision Statement
Build an Angular front-end that feels like monday.com: clean boards, fast filters, slick drawers, and a dashboard that's actually useful. Architecture first, then modules. Fully responsive.

---

## 📋 Technology Stack

- **Framework**: Angular 17+ (standalone components preferred)
- **UI Library**: PrimeNG (better for board/table components)
- **Styling**: SCSS with custom design system
- **State Management**: RxJS + Services
- **Forms**: Reactive Forms
- **Icons**: PrimeIcons + Font Awesome
- **Charts**: Chart.js
- **HTTP**: HttpClient with Interceptors
- **Responsive**: Mobile-first approach

---

## 🏗️ Project Structure

```
src/
├── app/
│   ├── core/                           # Singleton services, guards, interceptors
│   │   ├── guards/
│   │   │   ├── auth.guard.ts
│   │   │   └── role.guard.ts
│   │   ├── interceptors/
│   │   │   ├── auth.interceptor.ts
│   │   │   ├── error.interceptor.ts
│   │   │   └── loading.interceptor.ts
│   │   ├── services/
│   │   │   ├── auth.service.ts
│   │   │   ├── session.service.ts
│   │   │   ├── permissions.service.ts
│   │   │   └── notification.service.ts
│   │   ├── layout/
│   │   │   ├── app-shell/
│   │   │   ├── sidebar/
│   │   │   └── topbar/
│   │   └── core.module.ts
│   │
│   ├── shared/                         # Reusable components, pipes, directives
│   │   ├── components/
│   │   │   ├── board-table/           # Monday-style table
│   │   │   ├── filter-bar/            # Search + filter chips
│   │   │   ├── details-drawer/        # Right-side drawer
│   │   │   ├── status-badge/          # Status indicators
│   │   │   ├── form-layout/           # Form sections
│   │   │   ├── empty-state/           # Empty states
│   │   │   ├── loading-skeleton/      # Loading states
│   │   │   ├── confirm-dialog/        # Confirmation dialogs
│   │   │   └── kpi-card/              # Dashboard KPI cards
│   │   ├── pipes/
│   │   │   ├── date-format.pipe.ts
│   │   │   ├── currency-format.pipe.ts
│   │   │   └── status-label.pipe.ts
│   │   ├── directives/
│   │   │   ├── has-permission.directive.ts
│   │   │   └── auto-focus.directive.ts
│   │   └── shared.module.ts
│   │
│   ├── features/                       # Feature modules (lazy-loaded)
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   ├── auth.module.ts
│   │   │   └── auth-routing.module.ts
│   │   │
│   │   ├── dashboard/
│   │   │   ├── components/
│   │   │   │   ├── kpi-cards/
│   │   │   │   ├── needs-attention/
│   │   │   │   └── quick-actions/
│   │   │   ├── dashboard.component.ts
│   │   │   ├── dashboard.module.ts
│   │   │   └── dashboard-routing.module.ts
│   │   │
│   │   ├── bookings/
│   │   │   ├── components/
│   │   │   │   ├── booking-list/
│   │   │   │   ├── booking-drawer/
│   │   │   │   ├── booking-form/
│   │   │   │   └── booking-timeline/
│   │   │   ├── services/
│   │   │   │   └── bookings-api.service.ts
│   │   │   ├── bookings.module.ts
│   │   │   └── bookings-routing.module.ts
│   │   │
│   │   ├── stock/
│   │   │   ├── components/
│   │   │   │   ├── stock-list/
│   │   │   │   ├── stock-drawer/
│   │   │   │   ├── stock-form/
│   │   │   │   └── movements-timeline/
│   │   │   ├── services/
│   │   │   │   └── stock-api.service.ts
│   │   │   ├── stock.module.ts
│   │   │   └── stock-routing.module.ts
│   │   │
│   │   ├── delivery-orders/
│   │   │   ├── components/
│   │   │   │   ├── do-list/
│   │   │   │   ├── do-drawer/
│   │   │   │   └── do-form/
│   │   │   ├── services/
│   │   │   │   └── do-api.service.ts
│   │   │   ├── delivery-orders.module.ts
│   │   │   └── delivery-orders-routing.module.ts
│   │   │
│   │   ├── invoices/
│   │   │   ├── components/
│   │   │   │   ├── invoice-list/
│   │   │   │   ├── invoice-drawer/
│   │   │   │   ├── invoice-form/
│   │   │   │   └── charges-section/
│   │   │   ├── services/
│   │   │   │   └── invoices-api.service.ts
│   │   │   ├── invoices.module.ts
│   │   │   └── invoices-routing.module.ts
│   │   │
│   │   └── admin/
│   │       ├── components/
│   │       │   ├── users/
│   │       │   └── master-data/
│   │       ├── services/
│   │       │   └── admin-api.service.ts
│   │       ├── admin.module.ts
│   │       └── admin-routing.module.ts
│   │
│   ├── models/                         # TypeScript interfaces
│   ├── app.component.ts
│   ├── app.module.ts
│   └── app-routing.module.ts
│
├── assets/
│   ├── styles/
│   │   ├── _variables.scss            # Design tokens
│   │   ├── _mixins.scss               # Reusable mixins
│   │   ├── _breakpoints.scss          # Responsive breakpoints
│   │   ├── _typography.scss           # Font system
│   │   └── _utilities.scss            # Utility classes
│   └── images/
│
├── environments/
│   ├── environment.ts
│   └── environment.prod.ts
│
└── styles.scss                         # Global styles
```

---

## 🎨 Design System Tokens

### `assets/styles/_variables.scss`
```scss
// Color Palette (Monday.com inspired)
$primary-color: #0073ea;
$primary-hover: #0060b9;
$success-color: #00c875;
$warning-color: #fdab3d;
$danger-color: #e44258;
$info-color: #579bfc;

// Neutral Colors
$gray-50: #f6f7fb;
$gray-100: #e6e9ef;
$gray-200: #c3c6d4;
$gray-300: #9699a6;
$gray-400: #676879;
$gray-500: #323338;

// Spacing Scale
$spacing-xs: 4px;
$spacing-sm: 8px;
$spacing-md: 16px;
$spacing-lg: 24px;
$spacing-xl: 32px;
$spacing-2xl: 48px;

// Typography
$font-family: 'Figtree', 'Roboto', -apple-system, sans-serif;
$font-size-xs: 12px;
$font-size-sm: 14px;
$font-size-base: 16px;
$font-size-lg: 18px;
$font-size-xl: 24px;
$font-size-2xl: 32px;

// Border Radius
$radius-sm: 4px;
$radius-md: 8px;
$radius-lg: 12px;
$radius-full: 9999px;

// Shadows
$shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
$shadow-md: 0 4px 6px rgba(0, 0, 0, 0.07);
$shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
$shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.15);

// Z-Index Scale
$z-dropdown: 1000;
$z-sticky: 1020;
$z-fixed: 1030;
$z-modal-backdrop: 1040;
$z-modal: 1050;
$z-popover: 1060;
$z-tooltip: 1070;
```

### `assets/styles/_breakpoints.scss`
```scss
// Mobile-first breakpoints
$breakpoint-sm: 640px;   // Small devices
$breakpoint-md: 768px;   // Tablets
$breakpoint-lg: 1024px;  // Laptops
$breakpoint-xl: 1280px;  // Desktops
$breakpoint-2xl: 1536px; // Large screens

// Mixins
@mixin mobile {
  @media (max-width: #{$breakpoint-md - 1px}) {
    @content;
  }
}

@mixin tablet {
  @media (min-width: $breakpoint-md) and (max-width: #{$breakpoint-lg - 1px}) {
    @content;
  }
}

@mixin desktop {
  @media (min-width: $breakpoint-lg) {
    @content;
  }
}

@mixin large-desktop {
  @media (min-width: $breakpoint-xl) {
    @content;
  }
}
```

---

## 📦 Step-by-Step Implementation

### Step 1: Create Workspace + Baseline Standards

#### Commands:
```powershell
# Create Angular project
ng new inventory-management-ui --routing --style=scss --standalone=false

cd inventory-management-ui

# Add PrimeNG
npm install primeng primeicons

# Add additional dependencies
npm install --save jwt-decode chart.js ng2-charts date-fns

# Add development tools
npm install --save-dev eslint prettier eslint-config-prettier
```

#### Configure ESLint + Prettier:
```json
// .eslintrc.json
{
  "extends": ["eslint:recommended", "prettier"],
  "rules": {
    "no-console": "warn",
    "no-debugger": "error"
  }
}
```

```json
// .prettierrc
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2
}
```

#### Update `angular.json`:
```json
{
  "styles": [
    "node_modules/primeng/resources/themes/lara-light-blue/theme.css",
    "node_modules/primeng/resources/primeng.min.css",
    "node_modules/primeicons/primeicons.css",
    "src/styles.scss"
  ]
}
```

#### Create `src/styles.scss`:
```scss
@import 'assets/styles/variables';
@import 'assets/styles/breakpoints';
@import 'assets/styles/typography';
@import 'assets/styles/utilities';

// Global resets
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: $font-family;
  font-size: $font-size-base;
  color: $gray-500;
  background-color: $gray-50;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

// Monday.com style scrollbar
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: $gray-100;
}

::-webkit-scrollbar-thumb {
  background: $gray-300;
  border-radius: $radius-full;

  &:hover {
    background: $gray-400;
  }
}
```

#### Update `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiBaseUrl: 'https://localhost:7001/api',
  appTitle: 'Inventory Management',
  tokenKey: 'inventory_token',
  userKey: 'inventory_user',
  pageSize: 20,
  enableDebugLogs: true
};
```

**Output**: ✅ Clean repo with consistent formatting and theme

---

### Step 2: Define Module Structure

#### Commands:
```powershell
# Core module
ng generate module core
ng generate service core/services/auth
ng generate service core/services/session
ng generate service core/services/permissions
ng generate service core/services/notification
ng generate guard core/guards/auth --implements CanActivate
ng generate guard core/guards/role --implements CanActivate
ng generate interceptor core/interceptors/auth
ng generate interceptor core/interceptors/error
ng generate interceptor core/interceptors/loading

# Core layout
ng generate component core/layout/app-shell --skip-tests
ng generate component core/layout/sidebar --skip-tests
ng generate component core/layout/topbar --skip-tests

# Shared module
ng generate module shared
ng generate component shared/components/board-table --skip-tests
ng generate component shared/components/filter-bar --skip-tests
ng generate component shared/components/details-drawer --skip-tests
ng generate component shared/components/status-badge --skip-tests
ng generate component shared/components/kpi-card --skip-tests
ng generate component shared/components/empty-state --skip-tests
ng generate component shared/components/loading-skeleton --skip-tests
ng generate component shared/components/confirm-dialog --skip-tests
ng generate component shared/components/form-section --skip-tests

# Pipes
ng generate pipe shared/pipes/date-format
ng generate pipe shared/pipes/currency-format
ng generate pipe shared/pipes/status-label

# Directives
ng generate directive shared/directives/has-permission
ng generate directive shared/directives/auto-focus

# Feature modules (lazy-loaded)
ng generate module features/auth --routing
ng generate component features/auth/login --skip-tests

ng generate module features/dashboard --routing
ng generate component features/dashboard/dashboard --skip-tests

ng generate module features/bookings --routing
ng generate component features/bookings/booking-list --skip-tests
ng generate component features/bookings/booking-drawer --skip-tests
ng generate component features/bookings/booking-form --skip-tests

ng generate module features/stock --routing
ng generate component features/stock/stock-list --skip-tests

ng generate module features/delivery-orders --routing
ng generate component features/delivery-orders/do-list --skip-tests

ng generate module features/invoices --routing
ng generate component features/invoices/invoice-list --skip-tests

ng generate module features/admin --routing
ng generate component features/admin/users --skip-tests
ng generate component features/admin/master-data --skip-tests
```

#### Update `src/app/app-routing.module.ts`:
```typescript
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';
import { AppShellComponent } from './core/layout/app-shell/app-shell.component';

const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: '',
    component: AppShellComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadChildren: () => import('./features/dashboard/dashboard.module').then(m => m.DashboardModule)
      },
      {
        path: 'bookings',
        loadChildren: () => import('./features/bookings/bookings.module').then(m => m.BookingsModule)
      },
      {
        path: 'stock',
        loadChildren: () => import('./features/stock/stock.module').then(m => m.StockModule)
      },
      {
        path: 'delivery-orders',
        loadChildren: () => import('./features/delivery-orders/delivery-orders.module').then(m => m.DeliveryOrdersModule)
      },
      {
        path: 'invoices',
        loadChildren: () => import('./features/invoices/invoices.module').then(m => m.InvoicesModule)
      },
      {
        path: 'admin',
        loadChildren: () => import('./features/admin/admin.module').then(m => m.AdminModule),
        canActivate: [RoleGuard],
        data: { roles: ['Admin'] }
      }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
```

**Output**: ✅ App compiles with lazy-loaded routes and stable base

---

## 📝 Next Steps Document

I'll create separate detailed implementation files for:
1. Step 3-6: Core Infrastructure
2. Step 7-12: Feature Modules
3. Shared Components Library
4. Responsive Design Patterns
5. QA Checklist

Would you like me to continue with the detailed implementation of each step?
