# Inventory Management UI - Angular Frontend

Modern Angular 17+ application for Inventory Management System built with PrimeNG and following enterprise-grade patterns.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ or 20+ (LTS)
- npm 9+ or 10+
- Angular CLI 17+

### Installation

```powershell
# Navigate to project directory
cd inventory-management-ui

# Install dependencies
npm install

# Start development server
npm start

# Open browser
# Navigate to http://localhost:4200
```

### First Time Setup

1. **Install dependencies:**
   ```powershell
   npm install
   ```

2. **Configure API URL:**
   Edit `src/environments/environment.ts` and update `apiBaseUrl` to point to your backend API.

3. **Run the application:**
   ```powershell
   npm start
   ```

4. **Login:**
   - Username: `admin`
   - Password: `Admin@123`

## 📁 Project Structure

```
src/
├── app/
│   ├── core/                    # Core services, guards, interceptors
│   │   ├── guards/
│   │   │   └── auth.guard.ts
│   │   ├── interceptors/
│   │   │   ├── auth.interceptor.ts
│   │   │   ├── error.interceptor.ts
│   │   │   └── loading.interceptor.ts
│   │   └── services/
│   │       ├── auth.service.ts
│   │       ├── notification.service.ts
│   │       └── loading.service.ts
│   │
│   ├── features/                # Feature modules
│   │   ├── auth/               # Authentication (login, logout)
│   │   ├── dashboard/          # Dashboard with KPIs
│   │   ├── bookings/           # Bookings management
│   │   ├── stock/              # Stock management
│   │   ├── delivery-orders/    # Delivery orders
│   │   ├── invoices/           # Invoicing
│   │   └── master-data/        # Master data CRUD
│   │
│   ├── shared/                  # Shared components, directives, pipes
│   │   ├── components/
│   │   ├── directives/
│   │   └── pipes/
│   │
│   ├── models/                  # TypeScript interfaces
│   │   ├── user.model.ts
│   │   ├── booking.model.ts
│   │   ├── stock-lot.model.ts
│   │   └── ...
│   │
│   ├── app.component.ts
│   ├── app.module.ts
│   └── app-routing.module.ts
│
├── assets/                      # Static assets
├── environments/                # Environment configurations
└── styles.scss                  # Global styles
```

## 🎨 Tech Stack

- **Framework:** Angular 17+
- **UI Library:** PrimeNG 17+
- **State Management:** RxJS (BehaviorSubject pattern)
- **HTTP:** HttpClient with Interceptors
- **Authentication:** JWT with guards
- **Forms:** Reactive Forms
- **Icons:** PrimeIcons
- **Charts:** Chart.js + ng2-charts

## 🔑 Features

### Implemented
✅ Core infrastructure (services, guards, interceptors)
✅ JWT authentication with auto-logout
✅ HTTP interceptors (auth, error handling, loading)
✅ Route guards (authentication)
✅ Notification service (toast messages)
✅ Loading service (global loading indicator)

### In Progress
🔄 Authentication module (login page)
🔄 App shell layout (sidebar, topbar)
🔄 Dashboard module

### Planned
⏳ Bookings module
⏳ Stock management module
⏳ Delivery orders module
⏳ Invoices module
⏳ Master data module

## 🛠️ Development

### Available Scripts

```powershell
# Start dev server
npm start

# Build for production
npm run build

# Run tests
npm test

# Lint code
ng lint
```

### Code Generation

```powershell
# Generate component
ng generate component features/bookings/booking-list

# Generate service
ng generate service features/bookings/services/booking

# Generate module
ng generate module features/bookings --routing
```

## 🔐 Authentication

The application uses JWT token-based authentication:

1. User logs in with username/password
2. Backend returns JWT token
3. Token stored in localStorage
4. AuthInterceptor adds token to all API requests
5. AuthGuard protects routes
6. Auto-logout on token expiration

## 📡 API Integration

All API calls go through the core services which use HttpClient with interceptors:

- **Base URL:** Configured in `environment.ts`
- **Authentication:** Bearer token in Authorization header
- **Error Handling:** Global error interceptor
- **Loading:** Automatic loading indicator

## 🎯 Best Practices

- **Clean Architecture:** Separation of concerns (core, features, shared)
- **Lazy Loading:** Feature modules loaded on demand
- **Type Safety:** Full TypeScript typing
- **Reactive Programming:** RxJS observables
- **Error Handling:** Centralized error interceptor
- **Security:** JWT authentication, route guards

## 📝 Environment Configuration

### Development (`environment.ts`)
```typescript
export const environment = {
  production: false,
  apiBaseUrl: 'https://localhost:7001/api',
  tokenKey: 'inventory_token',
  userKey: 'inventory_user'
};
```

### Production (`environment.prod.ts`)
```typescript
export const environment = {
  production: true,
  apiBaseUrl: 'https://your-production-api.com/api',
  tokenKey: 'inventory_token',
  userKey: 'inventory_user'
};
```

## 🚢 Deployment

### Build for Production

```powershell
npm run build
```

Output will be in `dist/inventory-management-ui/`

### Deploy to IIS

1. Copy contents of `dist/inventory-management-ui/` to IIS wwwroot
2. Add `web.config` for URL rewriting
3. Configure API URL in environment

### Deploy to Azure/AWS

- Use Azure Static Web Apps or AWS S3 + CloudFront
- Configure CORS on backend API
- Update environment.prod.ts with production API URL

## 📚 Documentation

- [Angular Documentation](https://angular.io/docs)
- [PrimeNG Documentation](https://primeng.org/)
- [RxJS Documentation](https://rxjs.dev/)

## 🤝 Contributing

1. Follow Angular style guide
2. Use TypeScript strict mode
3. Write unit tests for services
4. Use reactive forms
5. Implement proper error handling

## 📄 License

Proprietary - All rights reserved

---

**Status:** Core infrastructure complete. Authentication module in progress.

**Last Updated:** January 4, 2026
