# Database Scripts for Inventory Management

## Overview
This folder contains SQL scripts to set up the database for the Inventory Management Portal.

## Scripts Execution Order

### 1. Create Identity Tables
**File:** `01_CreateIdentityTables.sql`

This script creates all ASP.NET Identity tables required for authentication and authorization:
- AspNetUsers (with custom fields)
- AspNetRoles
- AspNetUserRoles
- AspNetUserClaims
- AspNetUserLogins
- AspNetUserTokens
- AspNetRoleClaims

**Execute:**
```sql
USE InventoryManagement;
GO

-- Run the script
:r 01_CreateIdentityTables.sql
```

Or in SQL Server Management Studio:
1. Open the file
2. Make sure you're connected to the correct database
3. Press F5 to execute

### 2. Seed Default Data
**File:** `02_SeedDefaultData.sql`

This script seeds:
- Default admin user (username: `admin`)
- Default roles (Admin, Manager, Operations, Finance, User)

**Important:** The password hash in this script is a placeholder. You have two options:

#### Option A: Let the Application Seed (Recommended)
1. Skip running this script
2. Run the .NET application
3. The application will automatically seed the admin user with password `Admin@123`

#### Option B: Manual Seeding
1. Generate the password hash using .NET:
   ```csharp
   var hasher = new PasswordHasher<ApplicationUser>();
   var hash = hasher.HashPassword(null, "Admin@123");
   Console.WriteLine(hash);
   ```
2. Update the `PasswordHash` value in the script
3. Execute the script

## Database Connection String

Make sure your connection string in `appsettings.json` matches:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=tcp:localhost,1433;Database=InventoryManagement;Integrated Security=True;TrustServerCertificate=True;Encrypt=False;"
  }
}
```

## Using Entity Framework Migrations (Alternative Approach)

Instead of running these SQL scripts manually, you can use EF Core migrations:

### 1. Install EF Core Tools
```bash
dotnet tool install --global dotnet-ef
```

### 2. Create Migration
```bash
cd D:\Companies\Projects\GitHub\backend\Inventory-management-portal\src\API\InventoryManagement.API

dotnet ef migrations add InitialCreate --project ../Infrastructure/InventoryManagement.Infrastructure --startup-project .
```

### 3. Apply Migration
```bash
dotnet ef database update --project ../Infrastructure/InventoryManagement.Infrastructure --startup-project .
```

This will:
- Create all Identity tables
- Create all application tables (Bookings, Stock, etc.)
- Seed the default admin user

## Default Credentials

After seeding (either method):
- **Username:** `admin`
- **Password:** `Admin@123`
- **Email:** `admin@inventory.com`
- **Role:** Admin

## Custom Fields in AspNetUsers

The `AspNetUsers` table includes custom fields for the Inventory Management system:

| Field | Type | Description |
|-------|------|-------------|
| FullName | NVARCHAR(256) | User's full name |
| Role | INT | User role enum (0=Admin, 1=Manager, 2=Operations, 3=User) |
| IsActive | BIT | Whether user account is active |
| CreatedAt | DATETIME2 | Creation timestamp |
| CreatedBy | INT | User ID who created this record |
| UpdatedAt | DATETIME2 | Last update timestamp |
| UpdatedBy | INT | User ID who last updated |
| IsDeleted | BIT | Soft delete flag |
| DeletedAt | DATETIME2 | Deletion timestamp |
| DeletedBy | INT | User ID who deleted |

## Troubleshooting

### Issue: Tables already exist
If you get errors about tables already existing:
1. Check if migrations were already run
2. Use `DROP TABLE` statements to remove existing tables (be careful!)
3. Or use a fresh database

### Issue: Cannot connect to SQL Server
1. Verify SQL Server is running
2. Check connection string
3. Verify SQL Server authentication mode
4. Check firewall settings

### Issue: Password hash not working
1. Don't use the placeholder hash from the script
2. Let the application seed the data on first run
3. Or generate a proper hash using .NET PasswordHasher

## Next Steps

After running these scripts:
1. Run the .NET API application
2. The application will seed additional data if needed
3. Test login with admin credentials
4. Access Swagger UI at `http://localhost:5000`

## Support

For issues:
1. Check the application logs
2. Verify database connection
3. Ensure SQL Server is running
4. Check that the database exists
