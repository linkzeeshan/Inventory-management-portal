# Inventory Management Portal - Backend

Modern, monday.com-style Inventory & Operations system for trading/import workflows built with Clean Architecture.

## Architecture

```
├── Domain Layer (Core Business Logic)
│   ├── Entities (Booking, StockLot, DeliveryOrder, Invoice, User, MasterData)
│   ├── Enums (BookingStatus, PaymentStatus, UserRole, etc.)
│   ├── Interfaces (IRepository<T>, IUnitOfWork)
│   └── Exceptions (DomainException, ValidationException, InsufficientStockException)
│
├── Application Layer (Business Services)
│   ├── DTOs (Request/Response models per module)
│   ├── Interfaces (IBookingService, IStockService, IDeliveryOrderService, etc.)
│   └── Services (Business logic implementation)
│
├── Infrastructure Layer (Data Access & External Services)
│   ├── Data (AppDbContext, Repositories, UnitOfWork)
│   ├── Identity (JWT authentication)
│   └── Services (PDF generation, audit logging)
│
└── API Layer (Controllers & Middleware)
    ├── Controllers (thin, delegate to services)
    └── Middleware (error handling, authentication)
```

## Tech Stack

- **.NET 8** - Web API
- **Entity Framework Core 8** - ORM with SQL Server
- **Clean Architecture** - Separation of concerns
- **Dynamic Repository Pattern** - Generic data access
- **JWT Authentication** - Secure API access
- **AutoMapper** - DTO mapping
- **FluentValidation** - Request validation

## Key Features

### Modules
1. **Dashboard** - KPIs, at-risk items, real-time metrics
2. **Booking** - Import booking lifecycle with status workflow
3. **Stock (Godown)** - Lot management with in-hand calculation
4. **Delivery Orders** - Stock reservation with validity tracking
5. **Billing/Invoices** - Multi-DO invoices with PDF generation
6. **Admin** - Users, roles, master data management

### Business Rules
- **No Overselling**: DO creation validates against in-hand stock
- **Status Workflow**: Booking status gates stock entry (Gate Out Cleared → Stock)
- **Audit Trail**: All critical changes logged (status, stock movements, payments)
- **Soft Delete**: Business records never hard-deleted
- **Stock Movements**: Full traceability (lot → DO → adjustments)

## Database Schema

### Core Tables
- `Users` - Authentication & authorization
- `Bookings` - Import bookings with status workflow
- `StockLots` - Godown inventory lots
- `DeliveryOrders` - Sales orders against stock
- `Invoices` - Billing with multiple DOs support
- `InvoiceItems` - Line items linked to DOs
- `InvoiceCharges` - Additional charges (Weight, Tulai, Plastic, Bardana, Cartage)
- `StockMovements` - Audit trail for stock changes
- `AuditLogs` - System-wide audit logging

### Master Data Tables
- `Companies`, `ShippingLines`, `Countries`, `Parties`, `Agents`
- `Banks`, `Godowns`, `Items`, `Brokers`, `PackingTypes`

## Getting Started

### Prerequisites
- .NET 8 SDK
- SQL Server 2019+ or SQL Server Express
- Visual Studio 2022 or VS Code

### Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd Inventory-management-portal
```

2. **Update connection string**
Edit `src/API/InventoryManagement.API/appsettings.json`:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=InventoryManagement;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

3. **Run migrations**
```bash
cd src/API/InventoryManagement.API
dotnet ef migrations add InitialCreate --project ../../Infrastructure/InventoryManagement.Infrastructure
dotnet ef database update
```

4. **Run the API**
```bash
dotnet run
```

API will be available at: `https://localhost:7001`

### Default Admin User
```
Username: admin
Password: Admin@123
Role: Admin
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Bookings
- `GET /api/bookings` - List bookings (with filters)
- `POST /api/bookings` - Create booking
- `GET /api/bookings/{id}` - Get booking details
- `PUT /api/bookings/{id}` - Update booking
- `PATCH /api/bookings/{id}/status` - Change status
- `GET /api/bookings/{id}/audit` - Get audit log

### Stock
- `GET /api/stock-lots` - List stock lots
- `POST /api/stock-lots` - Create stock lot
- `GET /api/stock-lots/{id}` - Get lot details
- `GET /api/stock-lots/{id}/movements` - Get movements

### Delivery Orders
- `GET /api/delivery-orders` - List DOs
- `POST /api/delivery-orders` - Create DO (validates stock)
- `GET /api/delivery-orders/{id}` - Get DO details
- `POST /api/delivery-orders/{id}/cancel` - Cancel DO (reverts stock)

### Invoices
- `GET /api/invoices` - List invoices
- `POST /api/invoices` - Create invoice
- `GET /api/invoices/{id}` - Get invoice details
- `GET /api/invoices/{id}/pdf` - Download PDF
- `PATCH /api/invoices/{id}/payment-status` - Update payment

### Dashboard
- `GET /api/dashboard/kpis` - Get KPI metrics
- `GET /api/dashboard/at-risk` - Get at-risk items

### Admin (Master Data)
- `GET/POST/PUT/DELETE /api/companies`
- `GET/POST/PUT/DELETE /api/parties`
- `GET/POST/PUT/DELETE /api/items`
- `GET/POST/PUT/DELETE /api/godowns`
- (Similar for all master data entities)

## Project Structure

```
src/
├── Domain/InventoryManagement.Domain/
│   ├── Entities/
│   │   ├── BaseEntity.cs
│   │   ├── Booking.cs
│   │   ├── StockLot.cs
│   │   ├── DeliveryOrder.cs
│   │   ├── Invoice.cs
│   │   └── MasterData/
│   ├── Enums/
│   ├── Interfaces/
│   ├── Exceptions/
│   └── Common/
│
├── Application/InventoryManagement.Application/
│   ├── DTOs/
│   │   ├── Auth/
│   │   ├── Booking/
│   │   ├── Stock/
│   │   ├── DeliveryOrder/
│   │   ├── Invoice/
│   │   └── Dashboard/
│   ├── Interfaces/
│   └── Services/
│
├── Infrastructure/InventoryManagement.Infrastructure/
│   ├── Data/
│   │   ├── AppDbContext.cs
│   │   ├── Configurations/
│   │   └── Repositories/
│   └── Services/
│
└── API/InventoryManagement.API/
    ├── Controllers/
    ├── Middleware/
    └── Program.cs
```

## Next Steps

### Remaining Implementation
1. **Complete Service Implementations**
   - StockService (with in-hand calculation)
   - DeliveryOrderService (with stock validation)
   - InvoiceService (with PDF generation)
   - DashboardService (KPIs & at-risk items)
   - AuditService (logging)

2. **API Layer**
   - Controllers for all modules
   - JWT authentication middleware
   - Global error handling
   - CORS configuration

3. **Infrastructure Services**
   - PDF generation (QuestPDF or similar)
   - Email notifications
   - File upload/storage

4. **Database Migrations**
   - Initial migration with seed data
   - Default admin user
   - Sample master data

5. **Testing**
   - Unit tests for services
   - Integration tests for APIs
   - End-to-end scenarios

## Contributing

1. Follow Clean Architecture principles
2. Keep services focused and single-responsibility
3. Always use the UnitOfWork for transactions
4. Log critical changes via AuditService
5. Validate inputs with FluentValidation
6. Return Result<T> from services

## License

Proprietary - All rights reserved
