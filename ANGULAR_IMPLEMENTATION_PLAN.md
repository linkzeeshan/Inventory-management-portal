# Angular Implementation Plan

## Phase 1: Project Setup & Core Infrastructure ✅

### 1.1 Install Prerequisites
- [ ] Install Node.js LTS (v20.x or v22.x)
- [ ] Install Angular CLI: `npm install -g @angular/cli@latest`
- [ ] Verify installations

### 1.2 Create Angular Project
```powershell
cd "c:\Zeeshan Ayyub\Companies\Backend\Inventory-management-portal"
ng new inventory-management-ui --routing --style=scss --standalone=false
cd inventory-management-ui
```

### 1.3 Install Dependencies
```powershell
# UI Framework
ng add @angular/material
npm install --save bootstrap @ng-bootstrap/ng-bootstrap

# Icons & Fonts
npm install --save @fortawesome/fontawesome-free

# Charts
npm install --save chart.js ng2-charts

# Notifications
npm install --save ngx-toastr

# JWT Handling
npm install --save jwt-decode

# Date handling
npm install --save date-fns
```

---

## Phase 2: Core Module Implementation

### 2.1 Create Core Module Structure
```powershell
ng generate module core
ng generate service core/services/auth
ng generate service core/services/api
ng generate service core/services/storage
ng generate service core/services/notification
ng generate guard core/guards/auth
ng generate guard core/guards/role
ng generate interceptor core/interceptors/auth
ng generate interceptor core/interceptors/error
ng generate interceptor core/interceptors/loading
```

### 2.2 Core Services

#### AuthService
**Purpose**: Handle authentication, token management, user state
**Methods**:
- `login(username, password): Observable<LoginResponse>`
- `logout(): void`
- `getCurrentUser(): User | null`
- `isAuthenticated(): boolean`
- `hasRole(role: string): boolean`
- `getToken(): string | null`

#### ApiService
**Purpose**: Centralized HTTP client wrapper
**Methods**:
- `get<T>(endpoint: string): Observable<T>`
- `post<T>(endpoint: string, data: any): Observable<T>`
- `put<T>(endpoint: string, data: any): Observable<T>`
- `delete<T>(endpoint: string): Observable<T>`

#### StorageService
**Purpose**: LocalStorage/SessionStorage wrapper
**Methods**:
- `setItem(key: string, value: any): void`
- `getItem(key: string): any`
- `removeItem(key: string): void`
- `clear(): void`

#### NotificationService
**Purpose**: Toast notifications
**Methods**:
- `success(message: string): void`
- `error(message: string): void`
- `warning(message: string): void`
- `info(message: string): void`

### 2.3 Guards

#### AuthGuard
- Check if user is authenticated
- Redirect to login if not
- Store return URL

#### RoleGuard
- Check if user has required role
- Redirect to unauthorized page if not

### 2.4 Interceptors

#### AuthInterceptor
- Add JWT token to all API requests
- Add `Authorization: Bearer {token}` header

#### ErrorInterceptor
- Handle HTTP errors globally
- Show error notifications
- Handle 401 (redirect to login)
- Handle 403 (show unauthorized message)

#### LoadingInterceptor
- Show/hide loading spinner
- Track pending requests

---

## Phase 3: Shared Module Implementation

### 3.1 Create Shared Module
```powershell
ng generate module shared
ng generate component shared/components/header
ng generate component shared/components/sidebar
ng generate component shared/components/footer
ng generate component shared/components/loader
ng generate component shared/components/confirm-dialog
ng generate component shared/components/page-header
ng generate pipe shared/pipes/date-format
ng generate pipe shared/pipes/currency-format
ng generate pipe shared/pipes/status-badge
```

### 3.2 Shared Components

#### HeaderComponent
- Logo
- User menu (profile, logout)
- Notifications icon
- Search bar

#### SidebarComponent
- Navigation menu
- Role-based menu items
- Active route highlighting
- Collapsible menu

#### FooterComponent
- Copyright info
- Version number
- Links

#### LoaderComponent
- Full-page spinner
- Inline spinner option

#### ConfirmDialogComponent
- Reusable confirmation dialog
- Custom message
- Yes/No buttons

#### PageHeaderComponent
- Page title
- Breadcrumbs
- Action buttons

---

## Phase 4: Authentication Module

### 4.1 Create Auth Module
```powershell
ng generate module features/auth --routing
ng generate component features/auth/login
ng generate component features/auth/forgot-password
ng generate component features/auth/change-password
```

### 4.2 Login Component
**Features**:
- Username/Password form
- Remember me checkbox
- Form validation
- Error messages
- Loading state
- Redirect after login

**Form Fields**:
- Username (required)
- Password (required, min 6 chars)
- Remember Me (checkbox)

**API Integration**:
- POST `/api/account/login`
- Store token in localStorage
- Store user info
- Navigate to dashboard

---

## Phase 5: Dashboard Module

### 5.1 Create Dashboard Module
```powershell
ng generate module features/dashboard --routing
ng generate component features/dashboard/dashboard
ng generate component features/dashboard/stats-card
ng generate component features/dashboard/recent-activities
ng generate component features/dashboard/charts
ng generate service features/dashboard/services/dashboard
```

### 5.2 Dashboard Components

#### Stats Cards
- Total Bookings
- Stock In-Hand
- Pending Delivery Orders
- Total Revenue
- Icons and colors
- Click to navigate

#### Charts
- Booking trends (Line chart)
- Stock movement (Bar chart)
- Revenue by month (Area chart)
- Status distribution (Pie chart)

#### Recent Activities
- Latest bookings
- Recent stock movements
- Pending approvals
- Timestamps

---

## Phase 6: Bookings Module

### 6.1 Create Bookings Module
```powershell
ng generate module features/bookings --routing
ng generate component features/bookings/booking-list
ng generate component features/bookings/booking-form
ng generate component features/bookings/booking-detail
ng generate service features/bookings/services/booking
```

### 6.2 Booking List Component
**Features**:
- Data table with pagination
- Search/Filter
- Sort by columns
- Status badges
- Action buttons (View, Edit, Delete)
- Export to Excel

**Columns**:
- Booking No
- Date
- Company
- Shipping Line
- Container No
- Status
- Actions

### 6.3 Booking Form Component
**Features**:
- Reactive form
- Validation
- Dropdown for master data
- Date pickers
- Save/Cancel buttons
- Success/Error messages

**Form Fields**:
- Booking No (auto-generated)
- Booking Date
- Company (dropdown)
- Shipping Line (dropdown)
- Container No
- Container Size
- Seal No
- Vessel Name
- Voyage No
- Port of Loading
- Port of Discharge
- ETA
- Status
- Remarks

### 6.4 Booking Detail Component
**Features**:
- Read-only view
- Status change buttons
- Audit log
- Related stock lots
- Related delivery orders

---

## Phase 7: Stock Module

### 7.1 Create Stock Module
```powershell
ng generate module features/stock --routing
ng generate component features/stock/stock-list
ng generate component features/stock/stock-form
ng generate component features/stock/stock-movements
ng generate component features/stock/stock-detail
ng generate service features/stock/services/stock
```

### 7.2 Stock List Component
**Features**:
- Data table
- In-hand quantity display
- Low stock alerts
- Filter by booking, item, godown
- Export functionality

**Columns**:
- Stock Lot No
- Booking No
- Item
- Godown
- Received Qty
- In-Hand Qty
- Status
- Actions

### 7.3 Stock Form Component
**Form Fields**:
- Booking (dropdown)
- Item (dropdown)
- Godown (dropdown)
- Packing Type
- Received Quantity
- Weight Option
- Gross Weight
- Tare Weight
- Net Weight
- Remarks

### 7.4 Stock Movements Component
**Features**:
- Timeline view
- Movement history
- Balance after each movement
- User who made the movement
- Timestamps

---

## Phase 8: Delivery Orders Module

### 8.1 Create DO Module
```powershell
ng generate module features/delivery-orders --routing
ng generate component features/delivery-orders/do-list
ng generate component features/delivery-orders/do-form
ng generate component features/delivery-orders/do-detail
ng generate component features/delivery-orders/do-print
ng generate service features/delivery-orders/services/delivery-order
```

### 8.2 DO Form Component
**Features**:
- Select stock lot
- Show available quantity
- Validate quantity
- Party selection
- Multiple items per DO
- Print preview

**Form Fields**:
- DO No (auto-generated)
- DO Date
- Stock Lot (dropdown with available qty)
- Party (dropdown)
- Delivery Quantity
- Vehicle No
- Driver Name
- Remarks

---

## Phase 9: Invoices Module

### 9.1 Create Invoices Module
```powershell
ng generate module features/invoices --routing
ng generate component features/invoices/invoice-list
ng generate component features/invoices/invoice-form
ng generate component features/invoices/invoice-preview
ng generate component features/invoices/invoice-print
ng generate service features/invoices/services/invoice
```

### 9.2 Invoice Form Component
**Features**:
- Select delivery orders
- Add invoice items
- Add charges (Weight, Tulai, Plastic, etc.)
- Calculate totals
- Payment tracking
- PDF generation

**Sections**:
- Invoice Header (No, Date, Party, Due Date)
- Invoice Items (from DOs)
- Additional Charges
- Totals (Subtotal, Tax, Grand Total)
- Payment Info

---

## Phase 10: Master Data Module

### 10.1 Create Master Data Module
```powershell
ng generate module features/master-data --routing
ng generate component features/master-data/companies
ng generate component features/master-data/parties
ng generate component features/master-data/items
ng generate component features/master-data/godowns
ng generate component features/master-data/shipping-lines
ng generate component features/master-data/agents
ng generate component features/master-data/banks
ng generate component features/master-data/brokers
```

### 10.2 Generic CRUD Component
**Features**:
- List view with CRUD operations
- Add/Edit modal
- Delete confirmation
- Search and filter
- Import/Export

---

## Phase 11: Models & Interfaces

### Create TypeScript Models
```powershell
# Create models directory
mkdir src/app/models
```

**Files to create**:
- `user.model.ts`
- `booking.model.ts`
- `stock-lot.model.ts`
- `delivery-order.model.ts`
- `invoice.model.ts`
- `master-data.models.ts`
- `api-response.model.ts`
- `pagination.model.ts`

---

## Phase 12: Styling & Theming

### 12.1 Global Styles
**Files**:
- `src/styles.scss` - Global styles
- `src/assets/styles/_variables.scss` - Theme variables
- `src/assets/styles/_mixins.scss` - Reusable mixins
- `src/assets/styles/_utilities.scss` - Utility classes

### 12.2 Component Styles
- Use SCSS for all components
- Follow BEM naming convention
- Use theme variables
- Responsive design (mobile-first)

---

## Phase 13: Testing & Optimization

### 13.1 Unit Tests
- Write tests for services
- Test components
- Test guards and interceptors

### 13.2 Performance Optimization
- Lazy load modules
- Use OnPush change detection
- Optimize images
- Minimize bundle size
- Enable production mode

---

## Phase 14: Deployment

### 14.1 Build for Production
```powershell
ng build --configuration production
```

### 14.2 Deploy
- Copy `dist/` folder to web server
- Configure IIS/Nginx
- Setup SSL certificate
- Configure CORS on API

---

## Development Timeline

### Week 1: Setup & Core
- Day 1-2: Project setup, dependencies
- Day 3-4: Core services, guards, interceptors
- Day 5: Shared components

### Week 2: Auth & Dashboard
- Day 1-2: Authentication module
- Day 3-5: Dashboard with charts

### Week 3: Bookings Module
- Day 1-3: Booking list, form, detail
- Day 4-5: Testing and refinement

### Week 4: Stock Module
- Day 1-3: Stock management
- Day 4-5: Stock movements

### Week 5: DO & Invoices
- Day 1-2: Delivery orders
- Day 3-5: Invoices with PDF

### Week 6: Master Data & Polish
- Day 1-3: Master data CRUD
- Day 4-5: Testing, bug fixes, optimization

---

## Key Technologies

- **Framework**: Angular 17+
- **UI Library**: Angular Material / Bootstrap
- **State Management**: RxJS (Services)
- **Forms**: Reactive Forms
- **HTTP**: HttpClient with Interceptors
- **Routing**: Angular Router with Guards
- **Charts**: Chart.js / ng2-charts
- **Icons**: Font Awesome
- **Notifications**: ngx-toastr
- **Date**: date-fns
- **Build**: Angular CLI

---

## Success Criteria

✅ Responsive design (mobile, tablet, desktop)
✅ Role-based access control
✅ Real-time data updates
✅ Form validation
✅ Error handling
✅ Loading states
✅ Toast notifications
✅ PDF generation
✅ Export to Excel
✅ Search and filtering
✅ Pagination
✅ Audit logging
✅ Print functionality

---

Ready to build! 🚀

**Next Step**: Install Node.js and Angular CLI, then run the setup commands.
