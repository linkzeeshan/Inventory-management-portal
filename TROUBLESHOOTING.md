# Troubleshooting Guide

## Port Already in Use Error

**Error**: `Only one usage of each socket address (protocol/network address/port) is normally permitted.`

### Quick Fix

**Option 1: Kill the Process**
```powershell
# Find process using port 7001 (HTTPS)
netstat -ano | findstr :7001

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or kill all dotnet processes
Get-Process -Name "dotnet" | Stop-Process -Force
```

**Option 2: Change the Port**

Edit `src/API/InventoryManagement.API/Properties/launchSettings.json`:

```json
{
  "profiles": {
    "https": {
      "commandName": "Project",
      "dotnetRunMessages": true,
      "launchBrowser": true,
      "launchUrl": "swagger",
      "applicationUrl": "https://localhost:7002;http://localhost:5002",
      "environmentVariables": {
        "ASPNETCORE_ENVIRONMENT": "Development"
      }
    }
  }
}
```

Change `7001` to `7002` (or any available port).

**Option 3: Use Visual Studio**

If running from Visual Studio, just press **Shift+F5** to stop debugging, then **F5** to restart.

## Common Issues

### 1. Build Errors After Changes

**Solution**: Clean and rebuild
```powershell
dotnet clean
dotnet build
```

### 2. Migration Errors

**Error**: `Cannot connect to database`

**Solution**: Check SQL Server is running
```powershell
# Check SQL Server service
Get-Service -Name "MSSQL*"

# Start SQL Server if stopped
Start-Service -Name "MSSQLSERVER"
```

### 3. Database Already Exists

**Error**: `Database 'InventoryManagement' already exists`

**Solution**: Drop and recreate
```powershell
cd src/API/InventoryManagement.API
dotnet ef database drop --force
dotnet ef database update
```

### 4. Swagger Not Loading

**Solution**: 
1. Ensure you're accessing the correct URL: `https://localhost:7001`
2. Accept the self-signed certificate warning
3. Check the console for errors

### 5. Login Fails

**Error**: `Invalid username or password`

**Solution**: Ensure database was seeded
```sql
-- Check if admin user exists
SELECT * FROM AspNetUsers WHERE UserName = 'admin'
```

If no user exists, the seeding didn't run. Check:
1. Database connection string is correct
2. Run the application once to trigger seeding
3. Check console for seeding errors

### 6. Unauthorized Error

**Error**: `401 Unauthorized` in Swagger

**Solution**:
1. Login first: `POST /api/account/login`
2. Copy the token from response
3. Click "Authorize" button in Swagger
4. Enter: `Bearer YOUR_TOKEN_HERE` (include "Bearer " prefix)
5. Click "Authorize"

### 7. EF Core Tools Not Found

**Error**: `dotnet ef not recognized`

**Solution**: Install EF Core tools
```powershell
dotnet tool install --global dotnet-ef
# Or update if already installed
dotnet tool update --global dotnet-ef
```

### 8. Package Restore Fails

**Solution**: Clear NuGet cache
```powershell
dotnet nuget locals all --clear
dotnet restore
```

### 9. Identity Tables Not Created

**Error**: `Invalid object name 'AspNetUsers'`

**Solution**: Run migration
```powershell
cd src/API/InventoryManagement.API
dotnet ef migrations add AddIdentity --project ../../Infrastructure/InventoryManagement.Infrastructure
dotnet ef database update
```

### 10. Multiple Instances Running

**Solution**: Kill all dotnet processes
```powershell
# PowerShell
Get-Process -Name "dotnet" | Stop-Process -Force

# Or use Task Manager
# 1. Open Task Manager (Ctrl+Shift+Esc)
# 2. Find "dotnet.exe" processes
# 3. End Task for each
```

## Useful Commands

### Check Running Processes
```powershell
# List all dotnet processes
Get-Process -Name "dotnet"

# Find process using specific port
netstat -ano | findstr :7001
```

### Database Commands
```powershell
# List migrations
dotnet ef migrations list

# Remove last migration
dotnet ef migrations remove

# Update to specific migration
dotnet ef database update MigrationName

# Generate SQL script
dotnet ef migrations script
```

### Build Commands
```powershell
# Clean
dotnet clean

# Restore packages
dotnet restore

# Build
dotnet build

# Build specific project
dotnet build src/API/InventoryManagement.API

# Run
dotnet run --project src/API/InventoryManagement.API

# Run with watch (auto-reload)
dotnet watch run --project src/API/InventoryManagement.API
```

### Logs and Debugging
```powershell
# Run with verbose logging
dotnet run --verbosity detailed

# Check application logs
# Logs are in console output when running

# Enable EF Core logging
# Add to appsettings.Development.json:
{
  "Logging": {
    "LogLevel": {
      "Microsoft.EntityFrameworkCore": "Information"
    }
  }
}
```

## Port Configuration

Default ports:
- **HTTPS**: 7001
- **HTTP**: 5001

To change ports, edit `launchSettings.json`:
```json
"applicationUrl": "https://localhost:YOUR_HTTPS_PORT;http://localhost:YOUR_HTTP_PORT"
```

## Getting Help

1. Check console output for detailed error messages
2. Review `BUILD_SUCCESS.md` for setup verification
3. Check `QUICK_START_IDENTITY.md` for Identity-specific issues
4. Review logs in the console when running the application

## Prevention Tips

1. **Always stop the application** before making code changes
2. **Use `dotnet watch run`** for automatic reload during development
3. **Check ports** before starting: `netstat -ano | findstr :7001`
4. **Use Visual Studio debugger** for easier process management
5. **Keep one terminal** for running the app, don't start multiple instances

## Quick Reset

If everything is broken, start fresh:

```powershell
# 1. Stop all processes
Get-Process -Name "dotnet" | Stop-Process -Force

# 2. Clean solution
dotnet clean

# 3. Drop database
cd src/API/InventoryManagement.API
dotnet ef database drop --force

# 4. Restore packages
cd ../../..
dotnet restore

# 5. Build
dotnet build

# 6. Create migration
cd src/API/InventoryManagement.API
dotnet ef migrations add AddIdentity --project ../../Infrastructure/InventoryManagement.Infrastructure

# 7. Update database
dotnet ef database update

# 8. Run
dotnet run
```

This will give you a clean slate!
