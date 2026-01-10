# Angular Project Setup Script - Monday.com Style
# Run this script to generate the complete Angular project structure

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Angular Inventory Management Setup" -ForegroundColor Cyan
Write-Host "Monday.com Style Implementation" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Navigate to project root
$projectRoot = "c:\Zeeshan Ayyub\Companies\Backend\Inventory-management-portal"
Set-Location $projectRoot

# Step 1: Create Angular Project
Write-Host "Step 1: Creating Angular project..." -ForegroundColor Yellow
ng new inventory-management-ui --routing --style=scss --standalone=false --skip-git

Set-Location "inventory-management-ui"

# Step 2: Install Dependencies
Write-Host "`nStep 2: Installing dependencies..." -ForegroundColor Yellow
npm install --save primeng primeicons
npm install --save jwt-decode chart.js ng2-charts date-fns
npm install --save-dev eslint prettier eslint-config-prettier

# Step 3: Generate Core Module
Write-Host "`nStep 3: Generating core module..." -ForegroundColor Yellow
ng generate module core

# Core Services
ng generate service core/services/auth --skip-tests
ng generate service core/services/session --skip-tests
ng generate service core/services/permissions --skip-tests
ng generate service core/services/notification --skip-tests
ng generate service core/services/loading --skip-tests

# Core Guards
ng generate guard core/guards/auth --implements CanActivate --skip-tests
ng generate guard core/guards/role --implements CanActivate --skip-tests

# Core Interceptors
ng generate interceptor core/interceptors/auth --skip-tests
ng generate interceptor core/interceptors/error --skip-tests
ng generate interceptor core/interceptors/loading --skip-tests

# Core Layout
ng generate component core/layout/app-shell --skip-tests
ng generate component core/layout/sidebar --skip-tests
ng generate component core/layout/topbar --skip-tests

# Step 4: Generate Shared Module
Write-Host "`nStep 4: Generating shared module..." -ForegroundColor Yellow
ng generate module shared

# Shared Components
ng generate component shared/components/board-table --skip-tests
ng generate component shared/components/filter-bar --skip-tests
ng generate component shared/components/details-drawer --skip-tests
ng generate component shared/components/status-badge --skip-tests
ng generate component shared/components/kpi-card --skip-tests
ng generate component shared/components/empty-state --skip-tests
ng generate component shared/components/loading-skeleton --skip-tests
ng generate component shared/components/confirm-dialog --skip-tests
ng generate component shared/components/form-section --skip-tests

# Shared Pipes
ng generate pipe shared/pipes/date-format --skip-tests
ng generate pipe shared/pipes/currency-format --skip-tests
ng generate pipe shared/pipes/status-label --skip-tests

# Shared Directives
ng generate directive shared/directives/has-permission --skip-tests
ng generate directive shared/directives/auto-focus --skip-tests

# Step 5: Generate Feature Modules
Write-Host "`nStep 5: Generating feature modules..." -ForegroundColor Yellow

# Auth Module
ng generate module features/auth --routing
ng generate component features/auth/login --skip-tests

# Dashboard Module
ng generate module features/dashboard --routing
ng generate component features/dashboard/dashboard --skip-tests
ng generate component features/dashboard/components/kpi-cards --skip-tests
ng generate component features/dashboard/components/needs-attention --skip-tests
ng generate component features/dashboard/components/quick-actions --skip-tests
ng generate service features/dashboard/services/dashboard-api --skip-tests

# Bookings Module
ng generate module features/bookings --routing
ng generate component features/bookings/booking-list --skip-tests
ng generate component features/bookings/booking-drawer --skip-tests
ng generate component features/bookings/booking-form --skip-tests
ng generate component features/bookings/booking-timeline --skip-tests
ng generate service features/bookings/services/bookings-api --skip-tests

# Stock Module
ng generate module features/stock --routing
ng generate component features/stock/stock-list --skip-tests
ng generate component features/stock/stock-drawer --skip-tests
ng generate component features/stock/stock-form --skip-tests
ng generate component features/stock/movements-timeline --skip-tests
ng generate service features/stock/services/stock-api --skip-tests

# Delivery Orders Module
ng generate module features/delivery-orders --routing
ng generate component features/delivery-orders/do-list --skip-tests
ng generate component features/delivery-orders/do-drawer --skip-tests
ng generate component features/delivery-orders/do-form --skip-tests
ng generate service features/delivery-orders/services/do-api --skip-tests

# Invoices Module
ng generate module features/invoices --routing
ng generate component features/invoices/invoice-list --skip-tests
ng generate component features/invoices/invoice-drawer --skip-tests
ng generate component features/invoices/invoice-form --skip-tests
ng generate component features/invoices/charges-section --skip-tests
ng generate service features/invoices/services/invoices-api --skip-tests

# Admin Module
ng generate module features/admin --routing
ng generate component features/admin/users --skip-tests
ng generate component features/admin/master-data --skip-tests
ng generate service features/admin/services/admin-api --skip-tests

# Step 6: Create Directory Structure
Write-Host "`nStep 6: Creating directory structure..." -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path "src\app\models"
New-Item -ItemType Directory -Force -Path "src\assets\styles"
New-Item -ItemType Directory -Force -Path "src\assets\images"

# Step 7: Copy Model Files
Write-Host "`nStep 7: Copying model files..." -ForegroundColor Yellow
Copy-Item "..\angular-files\models\*.ts" "src\app\models\" -Force

# Step 8: Copy Environment Files
Write-Host "`nStep 8: Copying environment files..." -ForegroundColor Yellow
Copy-Item "..\angular-files\environments\environment.ts" "src\environments\" -Force
Copy-Item "..\angular-files\environments\environment.prod.ts" "src\environments\" -Force

# Step 9: Create Style Files
Write-Host "`nStep 9: Creating style files..." -ForegroundColor Yellow

# _variables.scss
@"
// Color Palette
`$primary-color: #0073ea;
`$primary-hover: #0060b9;
`$success-color: #00c875;
`$warning-color: #fdab3d;
`$danger-color: #e44258;
`$info-color: #579bfc;

// Neutral Colors
`$gray-50: #f6f7fb;
`$gray-100: #e6e9ef;
`$gray-200: #c3c6d4;
`$gray-300: #9699a6;
`$gray-400: #676879;
`$gray-500: #323338;

// Spacing Scale
`$spacing-xs: 4px;
`$spacing-sm: 8px;
`$spacing-md: 16px;
`$spacing-lg: 24px;
`$spacing-xl: 32px;
`$spacing-2xl: 48px;

// Typography
`$font-family: 'Figtree', 'Roboto', -apple-system, sans-serif;
`$font-size-xs: 12px;
`$font-size-sm: 14px;
`$font-size-base: 16px;
`$font-size-lg: 18px;
`$font-size-xl: 24px;
`$font-size-2xl: 32px;

// Border Radius
`$radius-sm: 4px;
`$radius-md: 8px;
`$radius-lg: 12px;
`$radius-full: 9999px;

// Shadows
`$shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
`$shadow-md: 0 4px 6px rgba(0, 0, 0, 0.07);
`$shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
`$shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.15);

// Z-Index Scale
`$z-dropdown: 1000;
`$z-sticky: 1020;
`$z-fixed: 1030;
`$z-modal-backdrop: 1040;
`$z-modal: 1050;
`$z-popover: 1060;
`$z-tooltip: 1070;
"@ | Out-File -FilePath "src\assets\styles\_variables.scss" -Encoding UTF8

# _breakpoints.scss
@"
// Mobile-first breakpoints
`$breakpoint-sm: 640px;
`$breakpoint-md: 768px;
`$breakpoint-lg: 1024px;
`$breakpoint-xl: 1280px;
`$breakpoint-2xl: 1536px;

@mixin mobile {
  @media (max-width: #{`$breakpoint-md - 1px}) {
    @content;
  }
}

@mixin tablet {
  @media (min-width: `$breakpoint-md) and (max-width: #{`$breakpoint-lg - 1px}) {
    @content;
  }
}

@mixin desktop {
  @media (min-width: `$breakpoint-lg) {
    @content;
  }
}

@mixin large-desktop {
  @media (min-width: `$breakpoint-xl) {
    @content;
  }
}
"@ | Out-File -FilePath "src\assets\styles\_breakpoints.scss" -Encoding UTF8

Write-Host "`n========================================" -ForegroundColor Green
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Cyan
Write-Host "1. Copy code from ANGULAR_CORE_INFRASTRUCTURE.md into generated files" -ForegroundColor White
Write-Host "2. Copy code from ANGULAR_SHARED_COMPONENTS.md into shared components" -ForegroundColor White
Write-Host "3. Copy code from ANGULAR_APP_SHELL_LAYOUT.md into layout components" -ForegroundColor White
Write-Host "4. Run: ng serve" -ForegroundColor White
Write-Host ""
Write-Host "Documentation:" -ForegroundColor Cyan
Write-Host "- ANGULAR_MONDAY_STYLE_IMPLEMENTATION.md - Architecture overview" -ForegroundColor White
Write-Host "- ANGULAR_CORE_INFRASTRUCTURE.md - Core services & guards" -ForegroundColor White
Write-Host "- ANGULAR_SHARED_COMPONENTS.md - Reusable UI components" -ForegroundColor White
Write-Host "- ANGULAR_APP_SHELL_LAYOUT.md - Layout components" -ForegroundColor White
Write-Host ""
