# ASP.NET Core Identity Migration Guide

## Changes Made

### 1. **User Entity Replaced with ApplicationUser**
- Old: Custom `User` entity with manual password hashing
- New: `ApplicationUser` extending `IdentityUser<int>`
- New: `ApplicationRole` extending `IdentityRole<int>`

### 2. **Database Tables**
Identity will create the following standard tables:
- `AspNetUsers` - User accounts
- `AspNetRoles` - Roles (Admin, Operations, Finance, Viewer)
- `AspNetUserRoles` - User-Role mapping
- `AspNetUserClaims` - User claims
- `AspNetUserLogins` - External login providers
- `AspNetRoleClaims` - Role claims
- `AspNetUserTokens` - Authentication tokens

### 3. **AppDbContext Updated**
- Now inherits from `IdentityDbContext<ApplicationUser, ApplicationRole, int>`
- Automatically includes all Identity tables
- Configured to use standard ASP.NET naming conventions

### 4. **Authentication Flow**
- Uses `UserManager<ApplicationUser>` for user operations
- Uses `SignInManager<ApplicationUser>` for login/logout
- Uses `RoleManager<ApplicationRole>` for role management
- Password hashing handled by Identity (secure by default)
- Account lockout after failed attempts
- Email confirmation support

### 5. **New AccountController**
Replaces the old `AuthController` with full Identity features:

**Endpoints:**
- `POST /api/account/login` - Login with username/password
- `POST /api/account/register` - Register new user (Admin only)
- `GET /api/account/me` - Get current user
- `POST /api/account/change-password` - Change password
- `GET /api/account/users` - List all users (Admin only)
- `PUT /api/account/users/{id}/toggle-status` - Enable/disable user (Admin only)

### 6. **Password Requirements**
Configured in `Program.cs`:
- Minimum 6 characters
- Requires digit
- Requires lowercase
- Requires uppercase
- No special characters required (can be enabled)

### 7. **Lockout Settings**
- Lockout duration: 5 minutes
- Max failed attempts: 5
- Enabled for new users

## Migration Steps

### Step 1: Delete Old Migration (if exists)
```powershell
cd src/API/InventoryManagement.API
dotnet ef migrations remove --project ../../Infrastructure/InventoryManagement.Infrastructure
```

### Step 2: Create New Migration
```powershell
dotnet ef migrations add AddIdentity --project ../../Infrastructure/InventoryManagement.Infrastructure
```

### Step 3: Update Database
```powershell
dotnet ef database update
```

This will:
- Create all Identity tables
- Seed default admin user
- Seed roles (Admin, Operations, Finance, Viewer)
- Seed master data

### Step 4: Test Login
```json
POST /api/account/login
{
  "username": "admin",
  "password": "Admin@123"
}
```

## Breaking Changes

### ✅ Fixed Automatically
- All references to `User` entity updated to `ApplicationUser`
- `UnitOfWork` no longer exposes `Users` repository (use `UserManager` instead)
- Foreign keys to Users table still work (using `int` as key type)

### ⚠️ Manual Updates Required
If you have existing code that references users:

**Before:**
```csharp
var user = await _unitOfWork.Users.GetByIdAsync(userId);
```

**After:**
```csharp
var user = await _userManager.FindByIdAsync(userId.ToString());
```

**Before:**
```csharp
var users = await _unitOfWork.Users.FindAsync(u => u.IsActive);
```

**After:**
```csharp
var users = _userManager.Users.Where(u => u.IsActive && !u.IsDeleted).ToList();
```

## Benefits of Identity

### ✅ Security
- Industry-standard password hashing (PBKDF2)
- Built-in protection against brute force attacks
- Account lockout mechanism
- Two-factor authentication support (can be enabled)
- Email confirmation workflow

### ✅ Features
- Password reset via email
- External login providers (Google, Microsoft, etc.)
- Claims-based authorization
- Role management
- User management APIs

### ✅ Maintenance
- Well-tested and maintained by Microsoft
- Regular security updates
- Extensive documentation
- Community support

## Default Credentials

**Admin User:**
- Username: `admin`
- Password: `Admin@123`
- Email: `admin@inventory.com`
- Role: Admin

**Roles Created:**
- Admin - Full access
- Operations - Booking, Stock, DO management
- Finance - Invoice and payment management
- Viewer - Read-only access

## Testing Checklist

- [ ] Login with admin credentials
- [ ] Create new user (register endpoint)
- [ ] Change password
- [ ] Test account lockout (5 failed attempts)
- [ ] Test role-based authorization
- [ ] Verify JWT token generation
- [ ] Test user enable/disable
- [ ] Verify soft delete still works

## Troubleshooting

### Issue: "Table 'AspNetUsers' already exists"
**Solution:** Drop the database and recreate:
```powershell
dotnet ef database drop
dotnet ef database update
```

### Issue: "Cannot login with admin credentials"
**Solution:** Ensure database was seeded:
```powershell
# Check if user exists in database
SELECT * FROM AspNetUsers WHERE UserName = 'admin'
```

### Issue: "Role not found"
**Solution:** Roles are created during seeding. Verify:
```powershell
SELECT * FROM AspNetRoles
```

## Advanced Configuration

### Enable Two-Factor Authentication
In `Program.cs`, add:
```csharp
builder.Services.AddIdentity<ApplicationUser, ApplicationRole>(options =>
{
    options.SignIn.RequireConfirmedEmail = true;
    options.Tokens.AuthenticatorTokenProvider = TokenOptions.DefaultAuthenticatorProvider;
})
```

### Add External Login (Google)
```csharp
builder.Services.AddAuthentication()
    .AddGoogle(options =>
    {
        options.ClientId = Configuration["Google:ClientId"];
        options.ClientSecret = Configuration["Google:ClientSecret"];
    });
```

### Custom Password Validator
```csharp
builder.Services.AddIdentity<ApplicationUser, ApplicationRole>(options =>
{
    options.Password.RequiredLength = 8;
    options.Password.RequireNonAlphanumeric = true;
    options.Password.RequireDigit = true;
    options.Password.RequireLowercase = true;
    options.Password.RequireUppercase = true;
    options.Password.RequiredUniqueChars = 4;
})
```

## API Changes Summary

### Removed
- `AuthController` (replaced with `AccountController`)
- Custom password hashing in `AuthService`
- `Users` repository in `UnitOfWork`

### Added
- `AccountController` with full Identity integration
- `ApplicationUser` and `ApplicationRole` entities
- Identity tables in database
- Role seeding
- Account lockout
- Password strength validation

## Next Steps

1. ✅ Run migration
2. ✅ Test login
3. ✅ Create test users with different roles
4. ✅ Test role-based authorization on controllers
5. ⏳ (Optional) Enable email confirmation
6. ⏳ (Optional) Add password reset functionality
7. ⏳ (Optional) Configure external login providers
