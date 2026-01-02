# Quick Start - ASP.NET Core Identity Setup

## ✅ What Changed

Your application now uses **ASP.NET Core Identity** for user management instead of custom authentication.

### Key Changes:
- ✅ `ApplicationUser` replaces custom `User` entity
- ✅ Standard Identity tables (`AspNetUsers`, `AspNetRoles`, etc.)
- ✅ `AccountController` replaces `AuthController`
- ✅ Secure password hashing (PBKDF2)
- ✅ Account lockout protection
- ✅ Role-based authorization

## 🚀 Setup Steps

### 1. Restore Packages
```powershell
cd "c:\Zeeshan Ayyub\Companies\Backend\Inventory-management-portal"
dotnet restore
```

### 2. Delete Old Migration (if exists)
```powershell
cd src/API/InventoryManagement.API
dotnet ef migrations remove --project ../../Infrastructure/InventoryManagement.Infrastructure --force
```

### 3. Create New Migration with Identity
```powershell
dotnet ef migrations add AddIdentity --project ../../Infrastructure/InventoryManagement.Infrastructure
```

### 4. Update Database
```powershell
dotnet ef database update
```

This creates:
- All Identity tables (AspNetUsers, AspNetRoles, etc.)
- Default admin user
- 4 roles (Admin, Operations, Finance, Viewer)
- Master data (Companies, Items, Godowns, etc.)

### 5. Run the API
```powershell
dotnet run
```

Access: `https://localhost:7001`

## 🧪 Test Login

### In Swagger UI:

1. **Login**
   - Endpoint: `POST /api/account/login`
   - Body:
   ```json
   {
     "username": "admin",
     "password": "Admin@123"
   }
   ```

2. **Copy Token** from response

3. **Authorize**
   - Click "Authorize" button (top right)
   - Enter: `Bearer YOUR_TOKEN_HERE`
   - Click "Authorize"

4. **Test Protected Endpoints**
   - Try `GET /api/account/me`
   - Try `GET /api/bookings`

## 📋 New API Endpoints

### Account Management
- `POST /api/account/login` - Login
- `POST /api/account/register` - Register user (Admin only)
- `GET /api/account/me` - Get current user
- `POST /api/account/change-password` - Change password
- `GET /api/account/users` - List all users (Admin only)
- `PUT /api/account/users/{id}/toggle-status` - Enable/disable user

### Old Endpoints (Still Work)
- `GET /api/bookings` - List bookings
- `POST /api/bookings` - Create booking
- `GET /api/stocklots` - List stock lots
- `POST /api/deliveryorders` - Create delivery order

## 🔐 Default Credentials

**Admin:**
- Username: `admin`
- Password: `Admin@123`
- Email: `admin@inventory.com`

**Roles:**
- Admin
- Operations
- Finance
- Viewer

## 📊 Database Tables Created

### Identity Tables (Standard ASP.NET)
- `AspNetUsers` - User accounts
- `AspNetRoles` - Roles
- `AspNetUserRoles` - User-role mapping
- `AspNetUserClaims` - User claims
- `AspNetUserLogins` - External logins
- `AspNetRoleClaims` - Role claims
- `AspNetUserTokens` - Auth tokens

### Business Tables (Your Domain)
- `Bookings`
- `StockLots`
- `DeliveryOrders`
- `Invoices`
- `InvoiceItems`
- `InvoiceCharges`
- `StockMovements`
- `AuditLogs`

### Master Data Tables
- `Companies`
- `ShippingLines`
- `Countries`
- `Parties`
- `Agents`
- `Banks`
- `Godowns`
- `Items`
- `Brokers`
- `PackingTypes`

## ✨ Features

### Security
- ✅ Secure password hashing (PBKDF2)
- ✅ Account lockout after 5 failed attempts
- ✅ Password requirements (6+ chars, upper, lower, digit)
- ✅ JWT token authentication
- ✅ Role-based authorization

### User Management
- ✅ Create/register users
- ✅ Enable/disable users
- ✅ Change password
- ✅ List all users
- ✅ Soft delete support

### Audit
- ✅ CreatedAt, UpdatedAt timestamps
- ✅ CreatedBy, UpdatedBy user tracking
- ✅ IsDeleted soft delete flag

## 🎯 Testing Workflow

1. **Login** → Get JWT token
2. **Authorize** in Swagger
3. **Create Booking** → Test Operations role
4. **Create Stock Lot** → Link to booking
5. **Create Delivery Order** → Validates stock
6. **Register New User** → Test Admin role
7. **Change Password** → Test user can update own password
8. **Toggle User Status** → Test Admin can disable users

## 🐛 Troubleshooting

### "Cannot connect to database"
- Check SQL Server is running
- Verify connection string in `appsettings.json`

### "Migration failed"
```powershell
# Drop database and start fresh
dotnet ef database drop --force
dotnet ef database update
```

### "Login failed"
- Ensure database was seeded
- Check: `SELECT * FROM AspNetUsers WHERE UserName = 'admin'`
- Password is case-sensitive: `Admin@123`

### "Unauthorized" in Swagger
- Login first to get token
- Click "Authorize" button
- Enter: `Bearer YOUR_TOKEN` (include "Bearer ")

## 📝 Code Examples

### Register New User (Admin only)
```json
POST /api/account/register
{
  "username": "john.doe",
  "email": "john@example.com",
  "password": "Password123",
  "role": "Operations",
  "fullName": "John Doe",
  "department": "Warehouse"
}
```

### Change Password
```json
POST /api/account/change-password
{
  "currentPassword": "Admin@123",
  "newPassword": "NewPassword123"
}
```

### Get Current User
```
GET /api/account/me
Authorization: Bearer YOUR_TOKEN
```

## 🎓 Next Steps

1. ✅ Test all endpoints in Swagger
2. ✅ Create users with different roles
3. ✅ Test role-based authorization
4. ⏳ Implement InvoiceService
5. ⏳ Implement DashboardService
6. ⏳ Build Angular frontend

## 📚 Documentation

- `IDENTITY_MIGRATION_GUIDE.md` - Detailed migration info
- `SETUP_GUIDE.md` - General setup
- `README.md` - Project overview
- Swagger UI - API documentation

## ✅ Checklist

- [ ] Restore packages
- [ ] Delete old migration
- [ ] Create new migration
- [ ] Update database
- [ ] Run API
- [ ] Test login in Swagger
- [ ] Authorize with JWT token
- [ ] Test protected endpoints
- [ ] Create test user
- [ ] Test role-based access

---

**Ready to go!** 🚀

Your backend now uses industry-standard ASP.NET Core Identity with secure password hashing, account lockout, and role management.
