# Database Setup Guide

## Current Issue
SQL Server is not running or not installed on your system.

## Solution Options

### Option 1: Use SQL Server LocalDB (Recommended for Development)

LocalDB is a lightweight version of SQL Server that's perfect for development.

#### Step 1: Check if LocalDB is installed
```powershell
sqllocaldb info
```

#### Step 2: If installed, update connection string

Edit `src/API/InventoryManagement.API/appsettings.json`:

**Change from:**
```json
"ConnectionStrings": {
  "DefaultConnection": "Server=localhost;Database=InventoryManagement;Trusted_Connection=True;TrustServerCertificate=True;"
}
```

**Change to:**
```json
"ConnectionStrings": {
  "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=InventoryManagement;Trusted_Connection=True;TrustServerCertificate=True;"
}
```

#### Step 3: Create and start LocalDB instance
```powershell
sqllocaldb create MSSQLLocalDB
sqllocaldb start MSSQLLocalDB
```

#### Step 4: Run migration
```powershell
cd src/API/InventoryManagement.API
dotnet ef migrations add InitialCreate --project ../../Infrastructure/InventoryManagement.Infrastructure
dotnet ef database update
```

---

### Option 2: Install SQL Server Express (Free)

#### Download and Install
1. Go to: https://www.microsoft.com/en-us/sql-server/sql-server-downloads
2. Download **SQL Server 2022 Express**
3. Run installer
4. Choose **Basic** installation
5. Accept defaults

#### After Installation
Connection string should work as-is:
```json
"Server=localhost;Database=InventoryManagement;Trusted_Connection=True;TrustServerCertificate=True;"
```

Or use instance name:
```json
"Server=localhost\\SQLEXPRESS;Database=InventoryManagement;Trusted_Connection=True;TrustServerCertificate=True;"
```

---

### Option 3: Use SQL Server in Docker

#### Step 1: Install Docker Desktop
Download from: https://www.docker.com/products/docker-desktop

#### Step 2: Run SQL Server container
```powershell
docker run -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=YourStrong@Passw0rd" -p 1433:1433 --name sqlserver -d mcr.microsoft.com/mssql/server:2022-latest
```

#### Step 3: Update connection string
```json
"ConnectionStrings": {
  "DefaultConnection": "Server=localhost,1433;Database=InventoryManagement;User Id=sa;Password=YourStrong@Passw0rd;TrustServerCertificate=True;"
}
```

---

### Option 4: Use In-Memory Database (Testing Only)

For quick testing without SQL Server:

#### Step 1: Add package
```powershell
cd src/Infrastructure/InventoryManagement.Infrastructure
dotnet add package Microsoft.EntityFrameworkCore.InMemory
```

#### Step 2: Update Program.cs

In `src/API/InventoryManagement.API/Program.cs`, change:

**From:**
```csharp
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
```

**To:**
```csharp
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseInMemoryDatabase("InventoryManagementDB"));
```

**Note:** In-memory database loses all data when app stops. Not for production!

---

## Quick Setup Steps (LocalDB - Recommended)

```powershell
# 1. Check LocalDB
sqllocaldb info

# 2. If not found, install SQL Server Express or use Docker

# 3. Update connection string in appsettings.json
# Use: Server=(localdb)\\mssqllocaldb;...

# 4. Create migration
cd "c:\Zeeshan Ayyub\Companies\Backend\Inventory-management-portal\src\API\InventoryManagement.API"
dotnet ef migrations add InitialCreate --project ../../Infrastructure/InventoryManagement.Infrastructure

# 5. Update database
dotnet ef database update

# 6. Run application
dotnet run
```

---

## Verify Database Connection

### Test Connection String
```powershell
# For LocalDB
sqlcmd -S "(localdb)\mssqllocaldb" -Q "SELECT @@VERSION"

# For SQL Server Express
sqlcmd -S "localhost\SQLEXPRESS" -Q "SELECT @@VERSION"

# For Docker/Standard SQL Server
sqlcmd -S "localhost" -U sa -P "YourStrong@Passw0rd" -Q "SELECT @@VERSION"
```

### Check Database Created
```powershell
# After running migration
sqlcmd -S "(localdb)\mssqllocaldb" -Q "SELECT name FROM sys.databases WHERE name = 'InventoryManagement'"
```

---

## Connection String Examples

### Windows Authentication (LocalDB)
```json
"Server=(localdb)\\mssqllocaldb;Database=InventoryManagement;Trusted_Connection=True;TrustServerCertificate=True;"
```

### Windows Authentication (SQL Server Express)
```json
"Server=localhost\\SQLEXPRESS;Database=InventoryManagement;Trusted_Connection=True;TrustServerCertificate=True;"
```

### SQL Authentication (Docker/Remote)
```json
"Server=localhost,1433;Database=InventoryManagement;User Id=sa;Password=YourPassword;TrustServerCertificate=True;"
```

### Azure SQL Database
```json
"Server=tcp:yourserver.database.windows.net,1433;Database=InventoryManagement;User Id=yourusername;Password=yourpassword;Encrypt=True;"
```

---

## Troubleshooting

### Error: "Login timeout expired"
**Solution:** SQL Server is not running
```powershell
# Check service
Get-Service -Name "MSSQL*"

# Start service
Start-Service -Name "MSSQLSERVER"
# Or for Express
Start-Service -Name "MSSQL$SQLEXPRESS"
```

### Error: "Cannot open database"
**Solution:** Run migration
```powershell
dotnet ef database update
```

### Error: "Login failed for user"
**Solution:** Check authentication mode
- Use `Trusted_Connection=True` for Windows Auth
- Use `User Id=sa;Password=...` for SQL Auth

### Error: "A network-related error occurred"
**Solution:** 
1. Check SQL Server is running
2. Verify server name in connection string
3. Enable TCP/IP in SQL Server Configuration Manager

---

## What Gets Created

After running `dotnet ef database update`, you'll have:

### Identity Tables
- `AspNetUsers` - User accounts
- `AspNetRoles` - Roles (Admin, Operations, Finance, Viewer)
- `AspNetUserRoles` - User-role mapping
- `AspNetUserClaims` - User claims
- `AspNetUserLogins` - External logins
- `AspNetRoleClaims` - Role claims
- `AspNetUserTokens` - Auth tokens

### Business Tables
- `Bookings` - Booking records
- `StockLots` - Stock inventory
- `DeliveryOrders` - Delivery orders
- `Invoices` - Invoice headers
- `InvoiceItems` - Invoice line items
- `InvoiceCharges` - Additional charges
- `StockMovements` - Stock movement history
- `AuditLogs` - Audit trail

### Master Data Tables
- `Companies` - Company master
- `ShippingLines` - Shipping lines
- `Countries` - Countries
- `Parties` - Parties/Customers
- `Agents` - Agents
- `Banks` - Banks
- `Godowns` - Warehouses
- `Items` - Items/Products
- `Brokers` - Brokers
- `PackingTypes` - Packing types

### Seeded Data
- Admin user: `admin` / `Admin@123`
- 4 roles: Admin, Operations, Finance, Viewer
- Sample master data

---

## Next Steps After Database Setup

1. ✅ Run the application: `dotnet run`
2. ✅ Open Swagger: `https://localhost:7001`
3. ✅ Login with: `admin` / `Admin@123`
4. ✅ Test API endpoints

---

## My Recommendation

**Use SQL Server LocalDB** - It's:
- ✅ Free
- ✅ Lightweight
- ✅ Pre-installed with Visual Studio
- ✅ Perfect for development
- ✅ No separate service to manage

Just update the connection string and run the migration!
