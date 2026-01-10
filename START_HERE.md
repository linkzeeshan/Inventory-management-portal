# 🚀 START HERE - Your First Steps

## Welcome! Let's Get Your Angular App Running

Follow these steps in order. Each step takes just a few minutes.

---

## ✅ Step 1: Install Node.js (5 minutes)

### Download and Install
1. Go to: **https://nodejs.org/**
2. Download the **LTS version** (Long Term Support)
3. Run the installer
4. Accept all defaults
5. Click "Install"

### Verify Installation
Open PowerShell and run:
```powershell
node --version
npm --version
```

You should see version numbers like:
```
v20.11.0
10.2.4
```

✅ **Checkpoint**: If you see version numbers, Node.js is installed!

---

## ✅ Step 2: Install Angular CLI (2 minutes)

### Install Globally
```powershell
npm install -g @angular/cli@latest
```

This will take 1-2 minutes. You'll see a progress bar.

### Verify Installation
```powershell
ng version
```

You should see Angular CLI version information.

✅ **Checkpoint**: If you see Angular CLI info, you're ready!

---

## ✅ Step 3: Create Your Angular Project (3 minutes)

### Navigate to Project Folder
```powershell
cd "c:\Zeeshan Ayyub\Companies\Backend\Inventory-management-portal"
```

### Create Angular Application
```powershell
ng new inventory-management-ui --routing --style=scss --standalone=false
```

**When prompted:**
- `Would you like to add Angular routing?` → Type **Y** and press Enter
- `Which stylesheet format would you like to use?` → Select **SCSS** and press Enter

This will take 2-3 minutes to create the project.

### Navigate into Project
```powershell
cd inventory-management-ui
```

✅ **Checkpoint**: You should now be inside the `inventory-management-ui` folder!

---

## ✅ Step 4: Install Required Packages (3 minutes)

### Install Dependencies
```powershell
npm install --save jwt-decode ngx-toastr @fortawesome/fontawesome-free bootstrap
```

### Install Angular Material (Optional but Recommended)
```powershell
ng add @angular/material
```

**When prompted:**
- Choose a theme: **Indigo/Pink** (or your preference)
- Set up global typography? → **Y**
- Include animations? → **Y**

✅ **Checkpoint**: Packages installed successfully!

---

## ✅ Step 5: Copy Ready-Made Files (2 minutes)

### Create Directories
```powershell
mkdir src\app\models
mkdir src\app\services
```

### Copy Model Files
```powershell
copy "..\angular-files\models\*.ts" "src\app\models\"
```

### Copy Environment Files
```powershell
copy "..\angular-files\environments\environment.ts" "src\environments\"
copy "..\angular-files\environments\environment.prod.ts" "src\environments\"
```

### Verify Files Copied
```powershell
dir src\app\models
dir src\environments
```

You should see:
- 7 model files in `models/`
- 2 environment files in `environments/`

✅ **Checkpoint**: Files copied successfully!

---

## ✅ Step 6: Generate Core Infrastructure (5 minutes)

### Generate Core Module and Services
```powershell
# Core module
ng generate module core

# Core services
ng generate service core/services/auth
ng generate service core/services/api
ng generate service core/services/notification

# Guards
ng generate guard core/guards/auth --implements CanActivate
ng generate guard core/guards/role --implements CanActivate

# Interceptors
ng generate interceptor core/interceptors/auth
ng generate interceptor core/interceptors/error
```

### Generate Shared Module
```powershell
ng generate module shared
ng generate component shared/components/header
ng generate component shared/components/sidebar
ng generate component shared/components/loader
```

### Generate Auth Module
```powershell
ng generate module features/auth --routing
ng generate component features/auth/login
```

✅ **Checkpoint**: All core files generated!

---

## ✅ Step 7: Configure the Application (5 minutes)

### Update `src/styles.scss`
Open the file and replace content with:

```scss
/* Import Bootstrap Grid */
@import 'bootstrap/dist/css/bootstrap-grid.min.css';

/* Import Font Awesome */
@import '@fortawesome/fontawesome-free/css/all.min.css';

/* Import Toastr */
@import 'ngx-toastr/toastr';

/* Global Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Roboto', 'Segoe UI', sans-serif;
  background-color: #f5f5f5;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}
```

### Update `src/app/app.module.ts`
Replace the content with:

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

✅ **Checkpoint**: Configuration complete!

---

## ✅ Step 8: Run the Application (1 minute)

### Start Development Server
```powershell
ng serve --open
```

This will:
1. Compile your application
2. Start the development server
3. Open your browser to http://localhost:4200

You should see the default Angular welcome page!

✅ **Checkpoint**: Application running successfully! 🎉

---

## 🎯 What You've Accomplished

✅ Node.js and Angular CLI installed  
✅ Angular project created  
✅ All dependencies installed  
✅ Ready-made files copied  
✅ Core infrastructure generated  
✅ Application configured  
✅ Development server running  

---

## 📋 Next Steps - Implement Features

Now that your app is running, you need to implement the actual functionality:

### Phase 1: Core Services (Next 30 minutes)
Open `ANGULAR_CODE_TEMPLATES.md` and copy the code for:
1. **AuthService** → `src/app/core/services/auth.service.ts`
2. **ApiService** → `src/app/core/services/api.service.ts`
3. **NotificationService** → `src/app/core/services/notification.service.ts`
4. **AuthGuard** → `src/app/core/guards/auth.guard.ts`
5. **AuthInterceptor** → `src/app/core/interceptors/auth.interceptor.ts`
6. **ErrorInterceptor** → `src/app/core/interceptors/error.interceptor.ts`

### Phase 2: Login Page (Next 1 hour)
Copy the login component code from `ANGULAR_CODE_TEMPLATES.md`:
1. **login.component.ts**
2. **login.component.html**
3. **login.component.scss**

### Phase 3: Business Services (Next 15 minutes)
Copy service files from `angular-files/services/` to `src/app/services/`:
```powershell
copy "..\angular-files\services\*.ts" "src\app\services\"
```

### Phase 4: Build Features (Next few days)
Follow the implementation plan in `ANGULAR_IMPLEMENTATION_PLAN.md`:
- Dashboard
- Bookings module
- Stock module
- Delivery Orders
- Invoices
- Master Data

---

## 🆘 Need Help?

### Common Issues

**Issue**: `ng: command not found`  
**Solution**: Close and reopen PowerShell after installing Angular CLI

**Issue**: Port 4200 already in use  
**Solution**: Run `ng serve --port 4300`

**Issue**: Module errors  
**Solution**: Run `npm install` again

### Documentation
- `ANGULAR_CODE_TEMPLATES.md` - Copy-paste ready code
- `ANGULAR_IMPLEMENTATION_PLAN.md` - Detailed implementation guide
- `TROUBLESHOOTING.md` - Common problems and solutions

---

## 🎉 Congratulations!

You now have a running Angular application! 

**Current Status:**
- ✅ Angular app running on http://localhost:4200
- ✅ All models ready to use
- ✅ Core infrastructure in place
- ⏳ Ready to implement features

**Next Action:** Open `ANGULAR_CODE_TEMPLATES.md` and start implementing the core services!

---

**Time Spent**: ~25 minutes  
**Time to Working Login**: ~1 hour from now  
**Time to Full App**: ~4-6 weeks  

Let's build something amazing! 🚀
