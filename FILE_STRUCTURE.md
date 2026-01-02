# Project File Structure

```
Inventory-management-portal/
│
├── .gitignore
├── InventoryManagement.sln
├── README.md
├── SETUP_GUIDE.md
├── IMPLEMENTATION_STATUS.md
├── PROJECT_SUMMARY.md
├── NEXT_STEPS.md
├── FILE_STRUCTURE.md
├── database-schema.sql
│
└── src/
    │
    ├── Domain/
    │   └── InventoryManagement.Domain/
    │       ├── InventoryManagement.Domain.csproj
    │       │
    │       ├── Entities/
    │       │   ├── BaseEntity.cs
    │       │   ├── User.cs
    │       │   ├── Booking.cs
    │       │   ├── StockLot.cs
    │       │   ├── DeliveryOrder.cs
    │       │   ├── Invoice.cs
    │       │   ├── InvoiceItem.cs
    │       │   ├── InvoiceCharge.cs
    │       │   ├── StockMovement.cs
    │       │   ├── AuditLog.cs
    │       │   └── MasterData/
    │       │       ├── Company.cs
    │       │       ├── ShippingLine.cs
    │       │       ├── Country.cs
    │       │       ├── Party.cs
    │       │       ├── Agent.cs
    │       │       ├── Bank.cs
    │       │       ├── Godown.cs
    │       │       ├── Item.cs
    │       │       ├── Broker.cs
    │       │       └── PackingType.cs
    │       │
    │       ├── Enums/
    │       │   ├── BookingStatus.cs
    │       │   ├── UserRole.cs
    │       │   ├── PaymentStatus.cs
    │       │   ├── WeightOption.cs
    │       │   ├── MovementType.cs
    │       │   └── DOStatus.cs
    │       │
    │       ├── Interfaces/
    │       │   ├── IRepository.cs
    │       │   └── IUnitOfWork.cs
    │       │
    │       ├── Exceptions/
    │       │   ├── DomainException.cs
    │       │   ├── InsufficientStockException.cs
    │       │   └── ValidationException.cs
    │       │
    │       └── Common/
    │           ├── Result.cs
    │           └── PagedResult.cs
    │
    ├── Application/
    │   └── InventoryManagement.Application/
    │       ├── InventoryManagement.Application.csproj
    │       │
    │       ├── DTOs/
    │       │   ├── Common/
    │       │   │   ├── PagedResult.cs
    │       │   │   └── ApiResponse.cs
    │       │   │
    │       │   ├── Auth/
    │       │   │   ├── LoginRequest.cs
    │       │   │   ├── LoginResponse.cs
    │       │   │   └── UserDto.cs
    │       │   │
    │       │   ├── Booking/
    │       │   │   ├── BookingDto.cs
    │       │   │   ├── CreateBookingRequest.cs
    │       │   │   ├── UpdateBookingRequest.cs
    │       │   │   ├── BookingFilterRequest.cs
    │       │   │   └── ChangeBookingStatusRequest.cs
    │       │   │
    │       │   ├── Stock/
    │       │   │   ├── StockLotDto.cs
    │       │   │   ├── CreateStockLotRequest.cs
    │       │   │   ├── StockMovementDto.cs
    │       │   │   └── StockFilterRequest.cs
    │       │   │
    │       │   ├── DeliveryOrder/
    │       │   │   ├── DeliveryOrderDto.cs
    │       │   │   ├── CreateDORequest.cs
    │       │   │   └── DOFilterRequest.cs
    │       │   │
    │       │   ├── Invoice/
    │       │   │   ├── InvoiceDto.cs
    │       │   │   ├── InvoiceItemDto.cs
    │       │   │   ├── InvoiceChargeDto.cs
    │       │   │   ├── CreateInvoiceRequest.cs
    │       │   │   ├── InvoiceFilterRequest.cs
    │       │   │   └── UpdatePaymentStatusRequest.cs
    │       │   │
    │       │   └── Dashboard/
    │       │       ├── DashboardKpiDto.cs
    │       │       └── AtRiskItemDto.cs
    │       │
    │       ├── Interfaces/
    │       │   ├── IAuthService.cs
    │       │   ├── IBookingService.cs
    │       │   ├── IStockService.cs
    │       │   ├── IDeliveryOrderService.cs
    │       │   ├── IInvoiceService.cs
    │       │   ├── IDashboardService.cs
    │       │   └── IAuditService.cs
    │       │
    │       └── Services/
    │           ├── AuthService.cs
    │           ├── BookingService.cs
    │           ├── StockService.cs
    │           ├── DeliveryOrderService.cs
    │           └── AuditService.cs
    │           │
    │           └── [PENDING]
    │               ├── InvoiceService.cs (⏳ To be implemented)
    │               └── DashboardService.cs (⏳ To be implemented)
    │
    ├── Infrastructure/
    │   └── InventoryManagement.Infrastructure/
    │       ├── InventoryManagement.Infrastructure.csproj
    │       │
    │       ├── Data/
    │       │   ├── AppDbContext.cs
    │       │   ├── DbInitializer.cs
    │       │   │
    │       │   ├── Configurations/
    │       │   │   ├── BookingConfiguration.cs
    │       │   │   ├── StockLotConfiguration.cs
    │       │   │   ├── DeliveryOrderConfiguration.cs
    │       │   │   ├── InvoiceConfiguration.cs
    │       │   │   └── UserConfiguration.cs
    │       │   │
    │       │   └── Repositories/
    │       │       ├── Repository.cs
    │       │       └── UnitOfWork.cs
    │       │
    │       └── Services/
    │           └── JwtTokenService.cs
    │
    └── API/
        └── InventoryManagement.API/
            ├── InventoryManagement.API.csproj
            ├── Program.cs
            ├── appsettings.json
            ├── appsettings.Development.json
            │
            ├── Controllers/
            │   ├── AuthController.cs
            │   ├── BookingsController.cs
            │   ├── StockLotsController.cs
            │   └── DeliveryOrdersController.cs
            │   │
            │   └── [PENDING]
            │       ├── InvoicesController.cs (⏳ To be implemented)
            │       ├── DashboardController.cs (⏳ To be implemented)
            │       └── MasterDataController.cs (⏳ To be implemented)
            │
            └── Properties/
                └── launchSettings.json
```

## File Count Summary

### ✅ Completed Files: 78
- **Domain Layer**: 27 files
  - Entities: 19 files
  - Enums: 6 files
  - Interfaces: 2 files
  - Exceptions: 3 files
  - Common: 2 files

- **Application Layer**: 28 files
  - DTOs: 20 files
  - Interfaces: 7 files
  - Services: 5 files (3 pending)

- **Infrastructure Layer**: 11 files
  - Data: 9 files
  - Services: 1 file
  - Configurations: 5 files

- **API Layer**: 7 files
  - Controllers: 4 files (3 pending)
  - Configuration: 3 files

- **Documentation**: 7 files
  - README.md
  - SETUP_GUIDE.md
  - IMPLEMENTATION_STATUS.md
  - PROJECT_SUMMARY.md
  - NEXT_STEPS.md
  - FILE_STRUCTURE.md
  - database-schema.sql

### ⏳ Pending Files: 5
- InvoiceService.cs
- DashboardService.cs
- InvoicesController.cs
- DashboardController.cs
- MasterDataController.cs

## Lines of Code (Estimated)

- **Domain Layer**: ~1,200 lines
- **Application Layer**: ~2,500 lines
- **Infrastructure Layer**: ~800 lines
- **API Layer**: ~600 lines
- **Documentation**: ~2,000 lines
- **Total**: ~7,100 lines

## Key Files to Know

### Entry Point
- `src/API/InventoryManagement.API/Program.cs` - Application startup, DI configuration

### Database
- `src/Infrastructure/InventoryManagement.Infrastructure/Data/AppDbContext.cs` - EF Core context
- `src/Infrastructure/InventoryManagement.Infrastructure/Data/DbInitializer.cs` - Seed data

### Core Services
- `src/Application/InventoryManagement.Application/Services/BookingService.cs` - Booking logic
- `src/Application/InventoryManagement.Application/Services/StockService.cs` - Stock management
- `src/Application/InventoryManagement.Application/Services/DeliveryOrderService.cs` - DO logic

### Controllers
- `src/API/InventoryManagement.API/Controllers/AuthController.cs` - Authentication
- `src/API/InventoryManagement.API/Controllers/BookingsController.cs` - Booking endpoints
- `src/API/InventoryManagement.API/Controllers/StockLotsController.cs` - Stock endpoints
- `src/API/InventoryManagement.API/Controllers/DeliveryOrdersController.cs` - DO endpoints

### Configuration
- `src/API/InventoryManagement.API/appsettings.json` - App configuration (connection string, JWT)

## Navigation Tips

### To Add a New Entity
1. Create entity in `Domain/Entities/`
2. Add DbSet in `AppDbContext.cs`
3. Create configuration in `Data/Configurations/`
4. Add repository property in `IUnitOfWork.cs` and `UnitOfWork.cs`
5. Create migration

### To Add a New Service
1. Create interface in `Application/Interfaces/`
2. Create implementation in `Application/Services/`
3. Register in `API/Program.cs`

### To Add a New Controller
1. Create controller in `API/Controllers/`
2. Inject required services
3. Add authorization attributes
4. Test in Swagger

## File Naming Conventions

- **Entities**: PascalCase, singular (e.g., `Booking.cs`, `StockLot.cs`)
- **DTOs**: PascalCase with suffix (e.g., `BookingDto.cs`, `CreateBookingRequest.cs`)
- **Services**: PascalCase with suffix (e.g., `BookingService.cs`, `IBookingService.cs`)
- **Controllers**: PascalCase with suffix (e.g., `BookingsController.cs`)
- **Configurations**: PascalCase with suffix (e.g., `BookingConfiguration.cs`)

## Folder Organization

### Domain Layer (Core)
- No dependencies on other layers
- Pure business logic
- Framework-agnostic

### Application Layer (Services)
- Depends on Domain
- Business logic implementation
- DTOs for data transfer

### Infrastructure Layer (Data Access)
- Depends on Domain
- EF Core implementation
- External services

### API Layer (Presentation)
- Depends on Application
- Thin controllers
- HTTP concerns only

This structure follows **Clean Architecture** principles with clear separation of concerns.
