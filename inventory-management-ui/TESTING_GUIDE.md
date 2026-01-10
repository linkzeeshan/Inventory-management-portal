# Angular Application Testing Guide

## 🚀 Quick Start - Testing Without Backend

The application is configured to run with **mock data** for testing all features without a backend API.

### Default Credentials
```
Username: admin
Password: Admin@123
```

---

## 📋 Prerequisites

1. **Node.js** (v18 or higher)
2. **Angular CLI** (v17 or higher)
   ```bash
   npm install -g @angular/cli
   ```

---

## 🔧 Setup Instructions

### 1. Install Dependencies
```bash
cd inventory-management-ui
npm install
```

### 2. Start Development Server
```bash
ng serve
```

The application will be available at: **http://localhost:4200**

### 3. Login
- Navigate to `http://localhost:4200/login`
- Enter credentials:
  - **Username**: `admin`
  - **Password**: `Admin@123`
- Click **Login**

---

## ✅ Features to Test

### 1. **Dashboard** (`/dashboard`)
- ✅ View KPI cards (Total Bookings, Pending Deliveries, Stock Value, Pending Payments)
- ✅ Check "Needs Attention" list
- ✅ Click on items to navigate to respective modules
- ✅ Test responsive design (resize browser)

### 2. **Bookings Module** (`/bookings`)
- ✅ View bookings list in table format
- ✅ Search bookings by number, company, party
- ✅ Filter by status (Confirmed, Pending, Cancelled)
- ✅ Click on a booking to view details in drawer
- ✅ Test Edit and Delete actions
- ✅ Check mobile responsive view

### 3. **Stock Module** (`/stock`)
- ✅ View stock lots with quantities (Initial, Sold, Reserved, In-Hand)
- ✅ Click on a lot to view details
- ✅ View stock movements timeline
- ✅ Check utilization progress bar
- ✅ Test "In-Hand Only" filter
- ✅ Verify color-coded summary cards

### 4. **Delivery Orders Module** (`/delivery-orders`)
- ✅ View delivery orders list
- ✅ Check expiry status badges (Active, Expiring Soon, Expired)
- ✅ Click on DO to view details
- ✅ View expiry alert banner with countdown
- ✅ Test "Expiring Soon" filter
- ✅ Check animated pulse effect on critical DOs

### 5. **Invoices Module** (`/invoices`)
- ✅ View invoices list
- ✅ Check payment status (Paid, Partial, Pending)
- ✅ Click on invoice to view details
- ✅ View payment status card with progress bar
- ✅ View charges breakdown in separate tab
- ✅ Test "Mark as Paid" action
- ✅ Test PDF download (mock)
- ✅ Filter by payment status

### 6. **Admin Module** (`/admin`)

#### Admin Dashboard
- ✅ View 5 color-coded admin cards
- ✅ Click on each card to navigate to management pages

#### Users Management (`/admin/users`)
- ✅ View users list
- ✅ Click "New User" to create
- ✅ Edit existing user
- ✅ Delete user
- ✅ Test role dropdown (Admin/User)
- ✅ Test active/inactive toggle

#### Companies Management (`/admin/companies`)
- ✅ View companies list
- ✅ Create new company
- ✅ Edit company details
- ✅ Delete company
- ✅ Test form validation

#### Parties Management (`/admin/parties`)
- ✅ View parties list
- ✅ Create new party (Buyer/Seller)
- ✅ Edit party details
- ✅ Delete party
- ✅ Check type badges

#### Items Management (`/admin/items`)
- ✅ View items list
- ✅ Create new item
- ✅ Edit item details
- ✅ Delete item
- ✅ Test unit dropdown (Kg, Liter, Piece, Box)

#### Godowns Management (`/admin/godowns`)
- ✅ View godowns list
- ✅ Create new godown
- ✅ Edit godown details
- ✅ Delete godown

---

## 🎨 Design & UI Testing

### Monday.com Style Elements
- ✅ Clean, modern card-based layouts
- ✅ Color-coded icons per module
- ✅ Hover effects on cards and buttons
- ✅ Smooth transitions and animations
- ✅ Consistent spacing and typography

### Responsive Testing
Test on different screen sizes:
1. **Desktop** (1920x1080)
2. **Tablet** (768x1024)
3. **Mobile** (375x667)

Use browser DevTools to test:
- Chrome: F12 → Toggle Device Toolbar
- Test sidebar collapse on mobile
- Check table to card view transformation
- Verify drawer becomes full-screen on mobile

### Component Testing
- ✅ **BoardTable**: Desktop table view, mobile card view
- ✅ **FilterBar**: Search, filter chips, clear all
- ✅ **DetailsDrawer**: Right sidebar (desktop), full-screen (mobile)
- ✅ **StatusBadge**: Color-coded status indicators
- ✅ **EmptyState**: When no data available
- ✅ **SkeletonLoader**: Loading states

---

## 🔄 Mock Data Configuration

### Switching Between Mock and Real API

**File**: `src/app/core/services/api/mock-api-adapter.service.ts`

```typescript
export class MockApiAdapterService {
  // Set to false when connecting to real backend
  public static readonly USE_MOCK_DATA = true;
}
```

### Mock Data Includes:
- 3 Users (admin, john.doe, jane.smith)
- 2 Companies
- 2 Parties (1 Buyer, 1 Seller)
- 3 Items
- 2 Godowns
- 3 Bookings
- 2 Stock Lots with movements
- 2 Delivery Orders (1 active, 1 expired)
- 3 Invoices (Paid, Partial, Pending)
- Dashboard KPIs and needs-attention items

---

## 🐛 Troubleshooting

### Issue: "Cannot find module" errors
**Solution**: Run `npm install` again

### Issue: Port 4200 already in use
**Solution**: 
```bash
ng serve --port 4300
```

### Issue: Login not working
**Solution**: 
- Verify credentials: `admin` / `Admin@123`
- Check browser console for errors
- Clear browser cache and localStorage

### Issue: Data not loading
**Solution**:
- Check `MockApiAdapterService.USE_MOCK_DATA` is `true`
- Check browser console for errors
- Verify mock data service is properly injected

### Issue: Styles not loading
**Solution**:
- Run `ng serve` again
- Clear browser cache
- Check `styles.scss` imports

---

## 📊 Testing Checklist

### Functionality
- [ ] Login with admin credentials
- [ ] Navigate through all modules
- [ ] Create, edit, delete operations work
- [ ] Search and filters work
- [ ] Pagination works
- [ ] Sorting works
- [ ] Drawers open and close properly
- [ ] Forms validate correctly
- [ ] Status badges display correctly

### Design
- [ ] All icons display correctly
- [ ] Colors match monday.com style
- [ ] Hover effects work
- [ ] Transitions are smooth
- [ ] Typography is consistent
- [ ] Spacing is uniform

### Responsive
- [ ] Sidebar collapses on mobile
- [ ] Tables become cards on mobile
- [ ] Drawers become full-screen on mobile
- [ ] All buttons are accessible
- [ ] Text is readable on all sizes

### Performance
- [ ] Pages load quickly
- [ ] No console errors
- [ ] Smooth scrolling
- [ ] No memory leaks

---

## 🔜 Next Steps - Connecting to .NET Backend

### 1. Update Environment Configuration
**File**: `src/environments/environment.ts`
```typescript
export const environment = {
  production: false,
  apiUrl: 'https://your-backend-api-url.com/api'
};
```

### 2. Disable Mock Data
**File**: `src/app/core/services/api/mock-api-adapter.service.ts`
```typescript
public static readonly USE_MOCK_DATA = false;
```

### 3. Update Authentication
**File**: `src/app/core/services/auth.service.ts`
- Uncomment real API call in `login()` method
- Remove mock authentication logic

### 4. Test with Real API
- Ensure backend is running
- Update CORS settings in backend
- Test all CRUD operations
- Verify JWT token handling

---

## 📝 Notes

- All TypeScript errors during development are expected (IDE indexing)
- The app will compile successfully with `ng build`
- Mock data persists only in memory (resets on refresh)
- For production, always set `USE_MOCK_DATA = false`

---

## 🎯 Success Criteria

The application is ready for backend integration when:
- ✅ All features work with mock data
- ✅ No console errors
- ✅ Responsive on all screen sizes
- ✅ All CRUD operations function correctly
- ✅ Navigation works smoothly
- ✅ UI matches monday.com design standards

---

**Happy Testing! 🚀**

For issues or questions, check the browser console for detailed error messages.
