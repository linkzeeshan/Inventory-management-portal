# Manual Angular Project Creation Guide

## Step 1: Create Angular Project (Run this command)

```powershell
cd "D:\Companies\Projects\GitHub\backend\Inventory-management-portal"
ng new inventory-management-ui --routing --style=scss --skip-git --package-manager=npm
```

**When prompted, answer:**
- Analytics: **N** (No)
- SSR: **N** (No)  
- AI Tools: **None** (just press Enter)

## Step 2: After project is created, run:

```powershell
cd inventory-management-ui
npm install
```

## Step 3: Install Required Dependencies

```powershell
# UI Framework - PrimeNG (modern, feature-rich)
npm install primeng primeicons

# HTTP & Forms (already included in Angular)
# @angular/common/http
# @angular/forms

# JWT Handling
npm install jwt-decode

# Date handling
npm install date-fns

# State management (optional - using RxJS)
# Already included

# Charts
npm install chart.js ng2-charts

# Notifications (PrimeNG includes toast)
```

## Step 4: I will then create all the files

Once you run these commands, I'll create:
- Core services (Auth, API, Notification)
- Guards and Interceptors
- Models (from angular-ui folder)
- Feature modules
- Components
- Routing configuration

---

**Please run Step 1 command now, and let me know when it's complete.**
