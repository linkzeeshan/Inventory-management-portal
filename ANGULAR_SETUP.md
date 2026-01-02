# Angular Frontend Setup Guide

## Prerequisites Installation

### Step 1: Install Node.js
1. Download Node.js LTS from: https://nodejs.org/
2. Run installer (choose LTS version - currently 20.x or 22.x)
3. Accept defaults and complete installation
4. Verify installation:
```powershell
node --version
npm --version
```

### Step 2: Install Angular CLI
```powershell
npm install -g @angular/cli@latest
```

Verify:
```powershell
ng version
```

---

## Create Angular Project

### Step 1: Create New Angular Application
```powershell
cd "c:\Zeeshan Ayyub\Companies\Backend\Inventory-management-portal"
ng new inventory-management-ui --routing --style=scss --standalone=false
```

**Options:**
- Routing: Yes
- Stylesheet: SCSS
- Standalone: No (we'll use modules for better organization)

### Step 2: Install Required Packages
```powershell
cd inventory-management-ui

# Angular Material (UI Components)
ng add @angular/material

# HTTP Client (already included)
# Forms (already included)

# Additional packages
npm install --save @ng-bootstrap/ng-bootstrap bootstrap
npm install --save @fortawesome/fontawesome-free
npm install --save chart.js ng2-charts
npm install --save ngx-toastr
npm install --save jwt-decode
```

---

## Project Structure

```
inventory-management-ui/
├── src/
│   ├── app/
│   │   ├── core/                    # Singleton services, guards, interceptors
│   │   │   ├── guards/
│   │   │   │   ├── auth.guard.ts
│   │   │   │   └── role.guard.ts
│   │   │   ├── interceptors/
│   │   │   │   ├── auth.interceptor.ts
│   │   │   │   ├── error.interceptor.ts
│   │   │   │   └── loading.interceptor.ts
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── api.service.ts
│   │   │   │   └── storage.service.ts
│   │   │   └── core.module.ts
│   │   │
│   │   ├── shared/                  # Shared components, directives, pipes
│   │   │   ├── components/
│   │   │   │   ├── header/
│   │   │   │   ├── sidebar/
│   │   │   │   ├── footer/
│   │   │   │   ├── loader/
│   │   │   │   └── confirm-dialog/
│   │   │   ├── directives/
│   │   │   ├── pipes/
│   │   │   │   ├── date-format.pipe.ts
│   │   │   │   └── currency-format.pipe.ts
│   │   │   └── shared.module.ts
│   │   │
│   │   ├── features/                # Feature modules
│   │   │   ├── auth/
│   │   │   │   ├── login/
│   │   │   │   ├── auth.module.ts
│   │   │   │   └── auth-routing.module.ts
│   │   │   │
│   │   │   ├── dashboard/
│   │   │   │   ├── dashboard.component.ts
│   │   │   │   ├── dashboard.module.ts
│   │   │   │   └── dashboard-routing.module.ts
│   │   │   │
│   │   │   ├── bookings/
│   │   │   │   ├── booking-list/
│   │   │   │   ├── booking-form/
│   │   │   │   ├── booking-detail/
│   │   │   │   ├── bookings.module.ts
│   │   │   │   ├── bookings-routing.module.ts
│   │   │   │   └── services/
│   │   │   │       └── booking.service.ts
│   │   │   │
│   │   │   ├── stock/
│   │   │   │   ├── stock-list/
│   │   │   │   ├── stock-form/
│   │   │   │   ├── stock-movements/
│   │   │   │   ├── stock.module.ts
│   │   │   │   └── services/
│   │   │   │       └── stock.service.ts
│   │   │   │
│   │   │   ├── delivery-orders/
│   │   │   │   ├── do-list/
│   │   │   │   ├── do-form/
│   │   │   │   ├── delivery-orders.module.ts
│   │   │   │   └── services/
│   │   │   │       └── delivery-order.service.ts
│   │   │   │
│   │   │   ├── invoices/
│   │   │   │   ├── invoice-list/
│   │   │   │   ├── invoice-form/
│   │   │   │   ├── invoice-preview/
│   │   │   │   ├── invoices.module.ts
│   │   │   │   └── services/
│   │   │   │       └── invoice.service.ts
│   │   │   │
│   │   │   └── master-data/
│   │   │       ├── companies/
│   │   │       ├── parties/
│   │   │       ├── items/
│   │   │       └── master-data.module.ts
│   │   │
│   │   ├── models/                  # TypeScript interfaces/models
│   │   │   ├── user.model.ts
│   │   │   ├── booking.model.ts
│   │   │   ├── stock.model.ts
│   │   │   ├── delivery-order.model.ts
│   │   │   ├── invoice.model.ts
│   │   │   └── api-response.model.ts
│   │   │
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   ├── app.component.scss
│   │   ├── app.module.ts
│   │   └── app-routing.module.ts
│   │
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── styles/
│   │       ├── _variables.scss
│   │       ├── _mixins.scss
│   │       └── _themes.scss
│   │
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   │
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
│
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

---

## Configuration Files

### environment.ts
```typescript
export const environment = {
  production: false,
  apiUrl: 'https://localhost:7001/api',
  tokenKey: 'inventory_token',
  userKey: 'inventory_user'
};
```

### environment.prod.ts
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-production-api.com/api',
  tokenKey: 'inventory_token',
  userKey: 'inventory_user'
};
```

---

## Key Features to Implement

### 1. Authentication Module
- Login page with JWT token handling
- Token storage in localStorage
- Auto-logout on token expiration
- Remember me functionality

### 2. Dashboard Module
- Statistics cards (Total Bookings, Stock In-Hand, Pending DOs, Revenue)
- Charts (Booking trends, Stock movement, Revenue)
- Recent activities
- Quick actions

### 3. Bookings Module
- List view with pagination, sorting, filtering
- Create/Edit booking form with validation
- Booking details view
- Status change workflow
- Audit log viewer

### 4. Stock Module
- Stock lots list
- Add/Edit stock lot
- Stock movements history
- In-hand quantity display
- Stock alerts for low inventory

### 5. Delivery Orders Module
- DO list with filters
- Create DO with stock validation
- Print DO
- Cancel DO functionality
- Available stock display

### 6. Invoices Module
- Invoice list
- Create invoice with items and charges
- Invoice preview
- PDF generation
- Payment tracking

### 7. Master Data Module
- Companies, Parties, Items, Godowns, etc.
- CRUD operations
- Import/Export functionality

---

## Styling & UI Framework

### Option 1: Angular Material (Recommended)
```scss
// styles.scss
@import '@angular/material/prebuilt-themes/indigo-pink.css';
@import 'bootstrap/dist/css/bootstrap-grid.min.css';
@import '@fortawesome/fontawesome-free/css/all.min.css';
```

### Option 2: Bootstrap + Custom
```scss
// styles.scss
@import 'bootstrap/dist/css/bootstrap.min.css';
@import '@fortawesome/fontawesome-free/css/all.min.css';
```

### Custom Theme Colors
```scss
// _variables.scss
$primary-color: #1976d2;
$secondary-color: #424242;
$success-color: #4caf50;
$warning-color: #ff9800;
$danger-color: #f44336;
$info-color: #2196f3;
```

---

## Routing Structure

```typescript
// app-routing.module.ts
const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { 
    path: 'auth', 
    loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule)
  },
  { 
    path: 'dashboard', 
    loadChildren: () => import('./features/dashboard/dashboard.module').then(m => m.DashboardModule),
    canActivate: [AuthGuard]
  },
  { 
    path: 'bookings', 
    loadChildren: () => import('./features/bookings/bookings.module').then(m => m.BookingsModule),
    canActivate: [AuthGuard]
  },
  { 
    path: 'stock', 
    loadChildren: () => import('./features/stock/stock.module').then(m => m.StockModule),
    canActivate: [AuthGuard]
  },
  { 
    path: 'delivery-orders', 
    loadChildren: () => import('./features/delivery-orders/delivery-orders.module').then(m => m.DeliveryOrdersModule),
    canActivate: [AuthGuard]
  },
  { 
    path: 'invoices', 
    loadChildren: () => import('./features/invoices/invoices.module').then(m => m.InvoicesModule),
    canActivate: [AuthGuard]
  },
  { 
    path: 'master-data', 
    loadChildren: () => import('./features/master-data/master-data.module').then(m => m.MasterDataModule),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Admin'] }
  },
  { path: '**', redirectTo: '/dashboard' }
];
```

---

## Quick Start Commands

### Development
```powershell
# Start dev server
ng serve

# Start with specific port
ng serve --port 4200

# Open browser automatically
ng serve --open
```

### Build
```powershell
# Development build
ng build

# Production build
ng build --configuration production

# Build with optimization
ng build --prod --aot --build-optimizer
```

### Generate Components
```powershell
# Generate component
ng generate component features/bookings/booking-list

# Generate service
ng generate service features/bookings/services/booking

# Generate module
ng generate module features/bookings --routing

# Generate guard
ng generate guard core/guards/auth
```

---

## Next Steps After Installation

1. ✅ Install Node.js and Angular CLI
2. ✅ Create Angular project
3. ✅ Install required packages
4. ✅ Setup project structure
5. ✅ Configure environments
6. ✅ Create core services (Auth, API, Storage)
7. ✅ Create shared components (Header, Sidebar, Footer)
8. ✅ Implement authentication module
9. ✅ Create dashboard
10. ✅ Implement feature modules

---

## Development Guidelines

### Code Style
- Use TypeScript strict mode
- Follow Angular style guide
- Use reactive forms
- Implement proper error handling
- Add loading states
- Use observables for async operations

### Best Practices
- Lazy load feature modules
- Use OnPush change detection where possible
- Unsubscribe from observables
- Use async pipe in templates
- Implement proper typing
- Add unit tests for services
- Use environment variables for configuration

---

## Testing

### Unit Tests
```powershell
ng test
```

### E2E Tests
```powershell
ng e2e
```

---

## Deployment

### Build for Production
```powershell
ng build --configuration production
```

Output will be in `dist/inventory-management-ui/`

### Deploy to IIS
1. Copy contents of `dist/inventory-management-ui/` to IIS wwwroot
2. Add `web.config` for URL rewriting
3. Configure API URL in environment

### Deploy to Azure/AWS
- Use Azure Static Web Apps
- Or AWS S3 + CloudFront
- Configure CORS on backend API

---

## Useful Resources

- Angular Docs: https://angular.io/docs
- Angular Material: https://material.angular.io/
- RxJS: https://rxjs.dev/
- TypeScript: https://www.typescriptlang.org/

---

Ready to build a modern, responsive inventory management system! 🚀
