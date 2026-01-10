-- =============================================
-- Seed Default Data for Inventory Management
-- =============================================

USE InventoryManagement;
GO

-- =============================================
-- Insert Default Admin User
-- Password: Admin@123
-- Password Hash generated for: Admin@123
-- =============================================

-- Check if admin user already exists
IF NOT EXISTS (SELECT 1 FROM AspNetUsers WHERE UserName = 'admin')
BEGIN
    -- Insert admin user
    -- Note: You'll need to generate the actual password hash using .NET Identity
    -- This is a placeholder - run the application first to let it seed the admin user
    -- Or use the following C# code to generate the hash:
    -- var hasher = new PasswordHasher<ApplicationUser>();
    -- var hash = hasher.HashPassword(null, "Admin@123");
    
    INSERT INTO [dbo].[AspNetUsers] 
    (
        [UserName],
        [NormalizedUserName],
        [Email],
        [NormalizedEmail],
        [EmailConfirmed],
        [PasswordHash],
        [SecurityStamp],
        [ConcurrencyStamp],
        [PhoneNumber],
        [PhoneNumberConfirmed],
        [TwoFactorEnabled],
        [LockoutEnd],
        [LockoutEnabled],
        [AccessFailedCount],
        [FullName],
        [Role],
        [IsActive],
        [CreatedAt],
        [IsDeleted]
    )
    VALUES
    (
        'admin',
        'ADMIN',
        'admin@inventory.com',
        'ADMIN@INVENTORY.COM',
        1,
        'AQAAAAIAAYagAAAAEKxqVxZ8qF5pN8vZ9xZ5qF5pN8vZ9xZ5qF5pN8vZ9xZ5qF5pN8vZ9xZ5qF5pN8vZ9xZ5qF5pN8vZ9xZ5qF==', -- Placeholder hash
        NEWID(),
        NEWID(),
        NULL,
        0,
        0,
        NULL,
        1,
        0,
        'System Administrator',
        0, -- Admin role
        1,
        GETUTCDATE(),
        0
    );

    PRINT 'Default admin user created. Username: admin';
    PRINT 'IMPORTANT: The password hash is a placeholder. Please run the application to properly seed the admin user with password: Admin@123';
END
ELSE
BEGIN
    PRINT 'Admin user already exists.';
END
GO

-- =============================================
-- Insert Sample Roles (Optional)
-- =============================================
IF NOT EXISTS (SELECT 1 FROM AspNetRoles WHERE Name = 'Admin')
BEGIN
    INSERT INTO [dbo].[AspNetRoles] ([Name], [NormalizedName], [ConcurrencyStamp])
    VALUES 
        ('Admin', 'ADMIN', NEWID()),
        ('Manager', 'MANAGER', NEWID()),
        ('Operations', 'OPERATIONS', NEWID()),
        ('Finance', 'FINANCE', NEWID()),
        ('User', 'USER', NEWID());

    PRINT 'Default roles created.';
END
GO

PRINT 'Seed data script completed!';
PRINT '';
PRINT '========================================';
PRINT 'IMPORTANT NOTES:';
PRINT '========================================';
PRINT '1. The admin user password hash is a placeholder';
PRINT '2. Run the .NET application to properly seed the database';
PRINT '3. The application will create the admin user with password: Admin@123';
PRINT '4. Or manually update the PasswordHash after generating it from .NET';
PRINT '========================================';
GO
