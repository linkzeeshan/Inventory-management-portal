# Angular Files - Ready to Use

## 📁 Folder Structure

This folder contains ready-to-use Angular TypeScript files that you can copy into your Angular project once it's created.

```
angular-files/
├── models/                          # TypeScript interfaces and models
│   ├── user.model.ts               # User, Login, Register models
│   ├── booking.model.ts            # Booking models and enums
│   ├── stock-lot.model.ts          # Stock lot and movement models
│   ├── delivery-order.model.ts     # Delivery order models
│   ├── invoice.model.ts            # Invoice, items, charges models
│   ├── master-data.models.ts       # All master data models
│   └── api-response.model.ts       # API response wrappers
│
├── services/                        # Business logic services
│   ├── booking.service.ts          # Booking CRUD operations
│   ├── stock.service.ts            # Stock management
│   ├── delivery-order.service.ts   # Delivery order operations
│   ├── invoice.service.ts          # Invoice management
│   ├── dashboard.service.ts        # Dashboard data
│   └── master-data.service.ts      # Master data CRUD
│
└── environments/                    # Environment configurations
    ├── environment.ts              # Development config
    └── environment.prod.ts         # Production config
```

## 🚀 How to Use These Files

### Step 1: Create Angular Project
```powershell
cd "c:\Zeeshan Ayyub\Companies\Backend\Inventory-management-portal"
ng new inventory-management-ui --routing --style=scss --standalone=false
cd inventory-management-ui
```

### Step 2: Install Dependencies
```powershell
npm install --save jwt-decode ngx-toastr
ng add @angular/material
```

### Step 3: Copy Files to Angular Project

#### Copy Models
```powershell
# Create models directory
mkdir src\app\models

# Copy all model files
copy "..\angular-files\models\*.ts" "src\app\models\"
```

#### Copy Services (after creating core services)
```powershell
# Create services directory
mkdir src\app\services

# Copy all service files
copy "..\angular-files\services\*.ts" "src\app\services\"
```

#### Copy Environments
```powershell
# Replace environment files
copy "..\angular-files\environments\environment.ts" "src\environments\"
copy "..\angular-files\environments\environment.prod.ts" "src\environments\"
```

### Step 4: Create Core Services First

Before using the business services, you need to create the core infrastructure:

```powershell
# Generate core module
ng generate module core

# Generate core services
ng generate service core/services/auth
ng generate service core/services/api
ng generate service core/services/notification
ng generate service core/services/storage

# Generate guards
ng generate guard core/guards/auth
ng generate guard core/guards/role

# Generate interceptors
ng generate interceptor core/interceptors/auth
ng generate interceptor core/interceptors/error
ng generate interceptor core/interceptors/loading
```

Then copy the code from `ANGULAR_CODE_TEMPLATES.md` into these generated files.

## 📋 What's Included

### Models (7 files)
✅ **user.model.ts** - User authentication and management
- User, UserRole enum
- LoginRequest, LoginResponse
- RegisterRequest, ChangePasswordRequest

✅ **booking.model.ts** - Booking management
- Booking, BookingStatus enum
- BookingRequest, BookingStatusChangeRequest

✅ **stock-lot.model.ts** - Stock inventory
- StockLot, StockStatus enum
- StockMovement, MovementType enum
- WeightOption enum

✅ **delivery-order.model.ts** - Delivery orders
- DeliveryOrder, DeliveryOrderStatus enum
- DeliveryOrderRequest, CancelDeliveryOrderRequest
- AvailableStock

✅ **invoice.model.ts** - Invoicing
- Invoice, InvoiceStatus enum
- InvoiceItem, InvoiceCharge
- ChargeType enum

✅ **master-data.models.ts** - All master data
- Company, ShippingLine, Country
- Party, Agent, Bank
- Godown, Item, Broker, PackingType

✅ **api-response.model.ts** - API wrappers
- ApiResponse<T>
- PagedResult<T>
- PaginationParams
- DashboardStats, ChartData
- AuditLog, SelectOption, TableColumn

### Services (6 files)
✅ **booking.service.ts** - Full CRUD + status change + audit logs
✅ **stock.service.ts** - CRUD + movements + in-hand quantity
✅ **delivery-order.service.ts** - CRUD + cancel + available stock
✅ **invoice.service.ts** - CRUD + PDF + payment tracking
✅ **dashboard.service.ts** - Stats + charts + recent activities
✅ **master-data.service.ts** - Generic CRUD for all master data

### Environments (2 files)
✅ **environment.ts** - Development configuration
✅ **environment.prod.ts** - Production configuration

## 🔧 Configuration

### Update API URL
Edit `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'https://localhost:7001/api',  // Your backend API URL
  tokenKey: 'inventory_token',
  userKey: 'inventory_user'
};
```

### Update for Production
Edit `src/environments/environment.prod.ts`:
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-production-api.com/api',  // Production API URL
  tokenKey: 'inventory_token',
  userKey: 'inventory_user'
};
```

## 📝 Usage Examples

### Using BookingService
```typescript
import { Component, OnInit } from '@angular/core';
import { BookingService } from '../services/booking.service';
import { Booking } from '../models/booking.model';

@Component({
  selector: 'app-booking-list',
  templateUrl: './booking-list.component.html'
})
export class BookingListComponent implements OnInit {
  bookings: Booking[] = [];
  loading = false;

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.loading = true;
    this.bookingService.getBookings({ pageNumber: 1, pageSize: 10 })
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.bookings = response.data.items;
          }
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading bookings:', error);
          this.loading = false;
        }
      });
  }
}
```

### Using StockService
```typescript
import { Component, OnInit } from '@angular/core';
import { StockService } from '../services/stock.service';
import { StockLot, StockMovement } from '../models/stock-lot.model';

@Component({
  selector: 'app-stock-detail',
  templateUrl: './stock-detail.component.html'
})
export class StockDetailComponent implements OnInit {
  stockLot?: StockLot;
  movements: StockMovement[] = [];

  constructor(
    private stockService: StockService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.loadStockLot(id);
    this.loadMovements(id);
  }

  loadStockLot(id: number): void {
    this.stockService.getStockLot(id).subscribe({
      next: (response) => {
        if (response.success) {
          this.stockLot = response.data;
        }
      }
    });
  }

  loadMovements(id: number): void {
    this.stockService.getStockMovements(id).subscribe({
      next: (response) => {
        if (response.success) {
          this.movements = response.data;
        }
      }
    });
  }
}
```

## 🎯 Next Steps

1. ✅ Install Node.js and Angular CLI
2. ✅ Create Angular project
3. ✅ Copy these files to your project
4. ✅ Create core services (Auth, API, Notification)
5. ✅ Implement authentication module
6. ✅ Create feature modules
7. ✅ Build UI components

## 📚 Additional Resources

- See `ANGULAR_SETUP.md` for complete setup guide
- See `ANGULAR_IMPLEMENTATION_PLAN.md` for implementation roadmap
- See `ANGULAR_CODE_TEMPLATES.md` for core service templates

## ⚠️ Important Notes

### TypeScript Errors Expected
The lint errors you see (Cannot find module '@angular/core', etc.) are **EXPECTED** because:
1. These files are templates, not part of an Angular project yet
2. Angular dependencies are not installed in this folder
3. Once you copy them to your Angular project, all imports will resolve correctly

### Don't Worry About:
- ❌ "Cannot find module '@angular/core'" - Normal, Angular not installed here
- ❌ "Cannot find module 'rxjs'" - Normal, RxJS not installed here
- ❌ "Cannot find module '../core/services/api.service'" - Normal, will exist after setup

### These Will Work When:
- ✅ You create the Angular project
- ✅ You install npm packages
- ✅ You copy files to correct locations
- ✅ You create the core services

## 🎉 Benefits

✅ **Type Safety** - Full TypeScript interfaces
✅ **Consistent** - Matches backend DTOs exactly
✅ **Ready to Use** - Copy and start coding
✅ **Well Organized** - Clear folder structure
✅ **Documented** - Comments and examples included
✅ **Best Practices** - Follows Angular style guide

---

**Status**: All files ready! Just install Angular and copy them over! 🚀
