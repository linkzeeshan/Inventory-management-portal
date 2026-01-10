# Angular Quick Start Guide - 15 Minutes Setup

## 🚀 Fast Track to Running Angular App

### Prerequisites (5 minutes)

#### 1. Install Node.js
- Download: https://nodejs.org/ (LTS version)
- Run installer, accept defaults
- Verify:
```powershell
node --version  # Should show v20.x or v22.x
npm --version   # Should show v10.x
```

#### 2. Install Angular CLI
```powershell
npm install -g @angular/cli@latest
```

Verify:
```powershell
ng version
```

---

## 📦 Create Project (3 minutes)

```powershell
# Navigate to project folder
cd "c:\Zeeshan Ayyub\Companies\Backend\Inventory-management-portal"

# Create Angular project
ng new inventory-management-ui --routing --style=scss --standalone=false

# When prompted:
# Would you like to add Angular routing? Yes
# Which stylesheet format would you like to use? SCSS

# Navigate into project
cd inventory-management-ui
```

---

## 📥 Install Packages (2 minutes)

```powershell
# Install required packages
npm install --save jwt-decode ngx-toastr @fortawesome/fontawesome-free bootstrap

# Install Angular Material (optional but recommended)
ng add @angular/material
# Choose a theme (Indigo/Pink recommended)
# Set up global typography? Yes
# Include animations? Yes
```

---

## 📁 Copy Ready-Made Files (2 minutes)

```powershell
# Create directories
mkdir src\app\models
mkdir src\app\services

# Copy model files
copy "..\angular-files\models\*.ts" "src\app\models\"

# Copy environment files
copy "..\angular-files\environments\environment.ts" "src\environments\"
copy "..\angular-files\environments\environment.prod.ts" "src\environments\"
```

---

## 🔧 Generate Core Infrastructure (3 minutes)

```powershell
# Generate core module and services
ng generate module core
ng generate service core/services/auth
ng generate service core/services/api
ng generate service core/services/notification
ng generate guard core/guards/auth --implements CanActivate
ng generate interceptor core/interceptors/auth
ng generate interceptor core/interceptors/error

# Generate shared module
ng generate module shared
ng generate component shared/components/header
ng generate component shared/components/sidebar
ng generate component shared/components/loader

# Generate auth module
ng generate module features/auth --routing
ng generate component features/auth/login

# Generate dashboard module
ng generate module features/dashboard --routing
ng generate component features/dashboard/dashboard
```

---

## 📝 Quick Configuration

### 1. Update `src/styles.scss`
```scss
/* Import Bootstrap Grid */
@import 'bootstrap/dist/css/bootstrap-grid.min.css';

/* Import Font Awesome */
@import '@fortawesome/fontawesome-free/css/all.min.css';

/* Import Angular Material theme */
@import '@angular/material/prebuilt-themes/indigo-pink.css';

/* Import Toastr */
@import 'ngx-toastr/toastr';

/* Global Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Roboto', sans-serif;
  background-color: #f5f5f5;
}
```

### 2. Update `src/app/app.module.ts`
```typescript
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ToastrModule } from 'ngx-toastr';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CoreModule } from './core/core.module';
import { SharedModule } from './shared/shared.module';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';
import { ErrorInterceptor } from './core/interceptors/error.interceptor';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    AppRoutingModule,
    CoreModule,
    SharedModule,
    ToastrModule.forRoot({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    })
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
```

### 3. Update `src/environments/environment.ts`
```typescript
export const environment = {
  production: false,
  apiUrl: 'https://localhost:7001/api',
  tokenKey: 'inventory_token',
  userKey: 'inventory_user'
};
```

---

## ▶️ Run the Application

```powershell
# Start development server
ng serve

# Or with specific port
ng serve --port 4200 --open
```

Open browser: http://localhost:4200

---

## 🎯 What You Have Now

✅ Angular project created
✅ All dependencies installed
✅ Models ready to use
✅ Core infrastructure generated
✅ Basic routing setup
✅ Development server running

---

## 📋 Next Steps (Implementation)

### Phase 1: Core Services (30 minutes)
Copy code from `ANGULAR_CODE_TEMPLATES.md`:
- AuthService
- ApiService
- NotificationService
- AuthGuard
- AuthInterceptor
- ErrorInterceptor

### Phase 2: Login Page (1 hour)
- Copy login component code
- Add form validation
- Implement authentication flow
- Test with backend API

### Phase 3: Dashboard (2 hours)
- Create dashboard layout
- Add statistics cards
- Implement charts
- Show recent activities

### Phase 4: Feature Modules (1 week)
- Bookings module
- Stock module
- Delivery Orders module
- Invoices module
- Master Data module

---

## 🔍 Verify Setup

### Check Angular Version
```powershell
ng version
```

### Check Installed Packages
```powershell
npm list --depth=0
```

### Build Project
```powershell
ng build
```

### Run Tests
```powershell
ng test
```

---

## 🐛 Common Issues

### Issue: "ng: command not found"
**Solution**: Restart terminal after installing Angular CLI

### Issue: Port 4200 already in use
**Solution**: 
```powershell
ng serve --port 4300
```

### Issue: Module not found errors
**Solution**: 
```powershell
npm install
```

### Issue: Cannot find module '@angular/core'
**Solution**: This is normal for template files. They work once in Angular project.

---

## 📚 Useful Commands

```powershell
# Generate component
ng generate component features/bookings/booking-list

# Generate service
ng generate service features/bookings/services/booking

# Generate module with routing
ng generate module features/bookings --routing

# Build for production
ng build --configuration production

# Run with specific configuration
ng serve --configuration production

# Open in browser automatically
ng serve --open

# Watch for changes
ng serve --watch
```

---

## 🎨 Recommended VS Code Extensions

1. **Angular Language Service** - IntelliSense for Angular
2. **Angular Snippets** - Code snippets
3. **TSLint** - TypeScript linting
4. **Prettier** - Code formatting
5. **Material Icon Theme** - Better file icons

---

## 📖 Learning Resources

- **Angular Docs**: https://angular.io/docs
- **Angular Material**: https://material.angular.io/
- **RxJS**: https://rxjs.dev/
- **TypeScript**: https://www.typescriptlang.org/

---

## ✅ Success Checklist

- [ ] Node.js installed
- [ ] Angular CLI installed
- [ ] Project created
- [ ] Dependencies installed
- [ ] Files copied
- [ ] Core modules generated
- [ ] App runs on localhost:4200
- [ ] No console errors
- [ ] Ready to implement features

---

## 🚀 You're Ready!

Your Angular development environment is set up and ready to go!

**Next**: Start implementing the authentication module using the code templates provided in `ANGULAR_CODE_TEMPLATES.md`.

**Time to first working app**: ~2-3 hours (with login and dashboard)

Good luck! 🎉
