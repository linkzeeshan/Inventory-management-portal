# Setup Guide - Inventory Management Portal

## Prerequisites

- ✅ .NET 8 SDK installed
- ✅ SQL Server 2019+ or SQL Server Express
- ✅ Visual Studio 2022 or VS Code with C# extension
- ✅ Git (optional)

## Step-by-Step Setup

### 1. Verify .NET Installation

```powershell
dotnet --version
# Should show 8.0.x
```

### 2. Update Database Connection String

Edit `src/API/InventoryManagement.API/appsettings.json`:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=InventoryManagement;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

**Common connection strings:**

- **Local SQL Server**: `Server=localhost;Database=InventoryManagement;Trusted_Connection=True;TrustServerCertificate=True;`
- **SQL Server Express**: `Server=localhost\\SQLEXPRESS;Database=InventoryManagement;Trusted_Connection=True;TrustServerCertificate=True;`
- **With credentials**: `Server=localhost;Database=InventoryManagement;User Id=sa;Password=YourPassword;TrustServerCertificate=True;`

### 3. Restore NuGet Packages

```powershell
cd "c:\Zeeshan Ayyub\Companies\Backend\Inventory-management-portal"
dotnet restore
```

### 4. Create Database Migration

```powershell
cd src/API/InventoryManagement.API
dotnet ef migrations add InitialCreate --project ../../Infrastructure/InventoryManagement.Infrastructure
```

### 5. Apply Migration to Database

```powershell
dotnet ef database update
```

This will:
- Create the database
- Create all tables
- Seed default admin user and master data

### 6. Build the Solution

```powershell
cd ../..
dotnet build
```

### 7. Run the API

```powershell
cd src/API/InventoryManagement.API
dotnet run
```

The API will start at:
- HTTPS: `https://localhost:7001`
- HTTP: `http://localhost:5001`

### 8. Access Swagger UI

Open your browser and navigate to:
```
https://localhost:7001
```

You should see the Swagger UI with all API endpoints.

## Testing the API

### 1. Login

**Endpoint**: `POST /api/auth/login`

**Request Body**:
```json
{
  "username": "admin",
  "password": "Admin@123"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "username": "admin",
      "email": "admin@inventory.com",
      "fullName": "System Administrator",
      "role": "Admin",
      "isActive": true
    },
    "expiresAt": "2026-01-03T10:00:00Z"
  }
}
```

### 2. Authorize in Swagger

1. Copy the `token` value from the login response
2. Click the **"Authorize"** button in Swagger (top right)
3. Enter: `Bearer YOUR_TOKEN_HERE`
4. Click **"Authorize"**

Now you can test all protected endpoints!

### 3. Test Booking Creation

**Endpoint**: `POST /api/bookings`

**Request Body**:
```json
{
  "companyId": 1,
  "partyId": 1,
  "bookingDate": "2026-01-02",
  "weight": 1000,
  "price": 500,
  "totalAmount": 500000
}
```

### 4. Test Stock Lot Creation

**Endpoint**: `POST /api/stocklots`

**Request Body**:
```json
{
  "entryDate": "2026-01-02",
  "godownId": 1,
  "itemId": 1,
  "initialBalance": 1000,
  "initialWeight": 1000
}
```

### 5. Test Delivery Order Creation

**Endpoint**: `POST /api/deliveryorders`

**Request Body**:
```json
{
  "doDate": "2026-01-02",
  "validityDays": 5,
  "buyerId": 2,
  "itemId": 1,
  "stockLotId": 1,
  "quantity": 100,
  "godownId": 1
}
```

## Troubleshooting

### Issue: "Cannot connect to SQL Server"

**Solution**: 
1. Verify SQL Server is running
2. Check connection string
3. Test connection with SQL Server Management Studio

### Issue: "Migration failed"

**Solution**:
```powershell
# Remove existing migration
dotnet ef migrations remove --project ../../Infrastructure/InventoryManagement.Infrastructure

# Create new migration
dotnet ef migrations add InitialCreate --project ../../Infrastructure/InventoryManagement.Infrastructure

# Apply migration
dotnet ef database update
```

### Issue: "Port already in use"

**Solution**: Edit `src/API/InventoryManagement.API/Properties/launchSettings.json` and change the port numbers.

### Issue: "Unauthorized" in Swagger

**Solution**: 
1. Login first via `/api/auth/login`
2. Copy the token
3. Click "Authorize" in Swagger
4. Enter: `Bearer YOUR_TOKEN`

## Default Seeded Data

### Users
- **Username**: admin
- **Password**: Admin@123
- **Role**: Admin

### Master Data
- 2 Companies (ABC Trading Co., XYZ Imports Ltd.)
- 3 Shipping Lines (Maersk, MSC, CMA CGM)
- 4 Countries (China, India, USA, UAE)
- 2 Parties (Global Traders Inc., Metro Distributors)
- 1 Agent (Port Agent Services)
- 2 Banks (National Bank, International Bank)
- 2 Godowns (Warehouse A, Warehouse B)
- 3 Items (Rice, Wheat, Sugar)
- 1 Broker (Trade Broker Co.)
- 3 Packing Types (CTN, Bag, Pallet)

## Next Steps

1. ✅ Test all endpoints in Swagger
2. ✅ Create sample bookings
3. ✅ Test status workflow (change booking status to "GateOutCleared")
4. ✅ Create stock lots
5. ✅ Create delivery orders (validates stock)
6. ✅ Test stock movements and in-hand calculation
7. ⏳ Implement remaining services (Invoice, Dashboard)
8. ⏳ Build Angular frontend

## API Documentation

Full API documentation is available in Swagger UI at `https://localhost:7001`

### Key Endpoints

**Authentication**
- POST `/api/auth/login` - Login
- GET `/api/auth/me` - Get current user
- POST `/api/auth/register` - Register new user (Admin only)

**Bookings**
- GET `/api/bookings` - List bookings (with filters)
- POST `/api/bookings` - Create booking
- GET `/api/bookings/{id}` - Get booking
- PUT `/api/bookings/{id}` - Update booking
- PATCH `/api/bookings/{id}/status` - Change status
- GET `/api/bookings/{id}/audit` - Get audit log

**Stock Lots**
- GET `/api/stocklots` - List stock lots
- POST `/api/stocklots` - Create stock lot
- GET `/api/stocklots/{id}` - Get stock lot
- GET `/api/stocklots/{id}/movements` - Get movements
- GET `/api/stocklots/{id}/in-hand` - Get in-hand quantity

**Delivery Orders**
- GET `/api/deliveryorders` - List delivery orders
- POST `/api/deliveryorders` - Create delivery order
- GET `/api/deliveryorders/{id}` - Get delivery order
- POST `/api/deliveryorders/{id}/cancel` - Cancel delivery order
- GET `/api/deliveryorders/stock/{stockLotId}/available` - Get available stock

## Support

For issues or questions, refer to:
- `README.md` - Project overview
- `IMPLEMENTATION_STATUS.md` - Implementation progress
- Swagger UI - API documentation

## Production Deployment Checklist

Before deploying to production:

- [ ] Replace simple password hashing with BCrypt
- [ ] Update JWT secret key in appsettings.json
- [ ] Configure proper CORS origins
- [ ] Enable HTTPS only
- [ ] Set up proper logging (Serilog, Application Insights)
- [ ] Configure database backups
- [ ] Set up monitoring and alerts
- [ ] Review and harden security settings
- [ ] Add rate limiting
- [ ] Configure proper error handling
- [ ] Set up CI/CD pipeline
