# Setup Instructions - Inventory Management UI

## Step-by-Step Setup Guide

### Step 1: Install Dependencies

```powershell
cd D:\Companies\Projects\GitHub\backend\Inventory-management-portal\inventory-management-ui
npm install
```

This will install all required packages:
- Angular 17+ framework
- PrimeNG UI components
- RxJS for reactive programming
- JWT-decode for token handling
- Chart.js for charts
- And all other dependencies

**Expected time:** 2-5 minutes depending on internet speed

### Step 2: Verify Installation

```powershell
# Check if installation was successful
npm list --depth=0
```

You should see all packages listed without errors.

### Step 3: Configure Backend API URL

Edit `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiBaseUrl: 'https://localhost:7001/api',  // ← Update this if your backend runs on different port
  tokenKey: 'inventory_token',
  userKey: 'inventory_user'
};
```

### Step 4: Start Development Server

```powershell
npm start
```

Or:

```powershell
ng serve
```

The application will start on `http://localhost:4200`

### Step 5: Open in Browser

Navigate to: `http://localhost:4200`

You should see the application loading.

### Step 6: Login

Use the default admin credentials:
- **Username:** `admin`
- **Password:** `Admin@123`

---

## Troubleshooting

### Issue: "npm install" fails

**Solution:**
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json

# Reinstall
npm install
```

### Issue: Port 4200 already in use

**Solution:**
```powershell
# Use different port
ng serve --port 4300
```

### Issue: Cannot find module errors

**Solution:**
These errors are normal before running `npm install`. After installation, all errors will resolve.

### Issue: Backend API not reachable

**Solution:**
1. Ensure backend API is running on `https://localhost:7001`
2. Check CORS configuration in backend
3. Verify API URL in `environment.ts`

### Issue: Login fails

**Solution:**
1. Check browser console for errors
2. Verify backend is running
3. Check network tab for API response
4. Ensure credentials are correct

---

## Next Steps After Setup

1. ✅ Application runs successfully
2. ✅ Can login with admin credentials
3. ⏳ Explore the dashboard (once implemented)
4. ⏳ Test CRUD operations
5. ⏳ Customize UI as needed

---

## Development Workflow

### Daily Development

```powershell
# Start backend API (in separate terminal)
cd D:\Companies\Projects\GitHub\backend\Inventory-management-portal\src\API\InventoryManagement.API
dotnet run

# Start frontend (in another terminal)
cd D:\Companies\Projects\GitHub\backend\Inventory-management-portal\inventory-management-ui
npm start
```

### Creating New Features

```powershell
# Generate new module
ng generate module features/my-feature --routing

# Generate component
ng generate component features/my-feature/my-component

# Generate service
ng generate service features/my-feature/services/my-service
```

### Building for Production

```powershell
npm run build
```

Output: `dist/inventory-management-ui/`

---

## File Structure Overview

```
inventory-management-ui/
├── src/
│   ├── app/
│   │   ├── core/              ← Core services (auth, API, notifications)
│   │   ├── features/          ← Feature modules (auth, dashboard, bookings, etc.)
│   │   ├── shared/            ← Shared components
│   │   ├── models/            ← TypeScript interfaces
│   │   ├── app.module.ts      ← Root module
│   │   └── app-routing.module.ts  ← Routing configuration
│   ├── environments/          ← Environment configs
│   ├── assets/                ← Static files
│   └── styles.scss            ← Global styles
├── package.json               ← Dependencies
├── angular.json               ← Angular configuration
└── tsconfig.json              ← TypeScript configuration
```

---

## Important Notes

1. **TypeScript Errors Before npm install:** Normal - will resolve after installation
2. **CORS Errors:** Configure CORS in backend API
3. **JWT Token:** Stored in localStorage with key `inventory_token`
4. **Auto-logout:** Happens when token expires
5. **Loading Indicator:** Automatic for all HTTP requests

---

## Support

If you encounter issues:

1. Check console for errors (F12 in browser)
2. Verify backend API is running
3. Check network tab for failed requests
4. Review this troubleshooting guide
5. Check Angular/PrimeNG documentation

---

**Ready to start development!** 🚀
