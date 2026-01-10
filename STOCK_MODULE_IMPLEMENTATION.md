# Stock Module Implementation - Complete Guide

## Overview
Monday-style Stock Board for Godown Lot-level inventory management with always-visible In-Hand quantities and clean path to Create DO from lots.

## ✅ Completed Components

### 1. Data Models (`stock.model.ts`)
- **StockLot Interface**: Complete lot data structure
- **StockMovement Interface**: Movement tracking (DO Deduction, DO Cancel, Adjustment, Return)
- **StockActivity Interface**: Activity logging
- **StockFilters Interface**: Comprehensive filtering
- **StockColumnConfig**: Column configuration for board table
- **StockSavedView**: Saved view management
- **DEFAULT_STOCK_COLUMNS**: Pre-configured column setup
- **LOW_STOCK_THRESHOLD**: Configurable threshold (default: 10)

### 2. Stock API Service (`stock-api.service.ts`)
**Endpoints:**
- `getStockLots(pageRequest)` - Paginated lot list
- `getStockLotById(id)` - Single lot details
- `createStockLot(dto)` - Create new lot
- `updateStockLot(dto)` - Update existing lot
- `deleteStockLot(id)` - Delete lot
- `getStockMovements(lotId)` - Lot movement history
- `getStockActivities(lotId)` - Lot activity log
- `adjustStock(dto)` - Manual stock adjustment
- `getInHandStock(request)` - Filter for in-hand only
- `getLowStock(request)` - Filter for low stock
- `getStockByGodown(godownId, request)` - Filter by godown
- `exportStockLots(filters)` - Export to Excel

### 3. Stock Facade Service (`stock.facade.ts`)
**State Management:**
- Lots list with pagination
- Filters (godown, item, packing, date range, in-hand, low stock)
- Selected lot with drawer state
- Movements and activities
- Column configuration
- Saved views

**Key Methods:**
- `loadStockLots()` - Load lots with filters
- `setQuickFilter(type)` - Quick toggles (All/In-Hand/Low Stock)
- `selectLot(lot)` - Open lot detail drawer
- `createStockLot(dto)` - Create new lot
- `updateStockLot(dto)` - Update lot
- `deleteStockLot(id)` - Delete lot
- `adjustStock(dto)` - Adjust stock quantity
- `navigateToCreateDO(lot)` - Navigate to DO creation with prefilled data
- `exportStockLots()` - Export filtered lots
- `saveView(view)` / `loadView(view)` / `deleteSavedView(id)` - View management
- `updateColumns(columns)` / `resetColumns()` - Column management

## 📋 Required Components to Build

### 1. Stock List Component (`stock-list.component.ts/html/scss`)

**Features:**
- Top bar with "Stock (Godown)" title
- New Stock Lot button (Admin/Operations only)
- Export, Column settings, Saved views buttons
- FilterBar with search + filters + chips + clear
- Quick toggles: All Lots | In-Hand > 0 | Low Stock
- BoardTable with sticky header, server paging
- Row actions: View, Edit, Create DO, Stock Adjustment
- Mobile: Card list view

**Columns:**
- Lot No (sticky)
- Entry Date
- Godown Name
- Item
- Item Description
- Initial Balance
- Initial Weight
- Quantity Sold (computed, read-only)
- In Hand Quantity (computed, read-only, **prominent badge**)
- Packing (CTN/Bag)
- Packing Type
- Rate
- Rate Count
- Rate Per KG
- Total Amount
- Comments

**Key UI Rules:**
- In-Hand must be visually prominent (badge/chip)
- If In-Hand is low, highlight row (soft warning)
- Computed fields (Quantity Sold, In-Hand) are not editable

### 2. Stock Form Component (`stock-form.component.ts/html/scss`)

**Form Fields:**
- Lot No (required)
- Entry Date (required)
- Godown Name (dropdown, required)
- Item (dropdown, required)
- Item Description
- Initial Balance (required, numeric >= 0)
- Initial Weight (numeric >= 0)
- Packing (dropdown: CTN/Bag)
- Packing Type
- Rate (numeric >= 0)
- Rate Count (numeric >= 0)
- Rate Per KG (numeric >= 0)
- Total Amount (computed from Rate × Initial Balance)
- Comments

**Computed Fields:**
- Quantity Sold = sum of DO deductions
- In-Hand = Initial Balance - Quantity Sold
- Total Amount = Rate × Initial Balance (or Rate Per KG × Initial Weight)

**Form Behavior:**
- If created from Booking "Gate Out Cleared", prefill relevant fields
- Mobile: One column, section cards collapsible, sticky Save/Cancel bar

### 3. Stock Detail Drawer (`stock-detail.component.ts/html/scss`)

**Header:**
- Lot No + In-Hand badge (prominent)
- Actions: Edit (if allowed), Create DO

**Tabs:**
1. **Details Tab**
   - All lot information in read-only format
   - Godown, Item, Entry Date
   - Initial Balance, Quantity Sold, In-Hand
   - Packing details
   - Rate information
   - Total Amount
   - Comments

2. **Movements Tab** (MUST HAVE)
   - Table with columns:
     - Type (DO Deduction / DO Cancel / Adjustment / Return)
     - Reference (DO Number or Adjustment ID)
     - Date
     - Quantity Change (- for deductions, + for additions)
     - Quantity Before
     - Quantity After
     - User
   - This builds trust in "In-Hand" calculation

3. **Activity Tab** (Optional)
   - Activity timeline
   - User actions (created, updated, adjusted)
   - Timestamps

## 🎨 UI/UX Guidelines

### Visual Hierarchy
1. **In-Hand Quantity** - Most prominent (large badge, color-coded)
   - Green: > threshold
   - Yellow: = threshold
   - Red: < threshold

2. **Lot No** - Secondary prominence (sticky column)

3. **Status Indicators**
   - Low Stock: Soft warning background on row
   - Zero Stock: Distinct visual treatment

### Color Coding
- **Green**: Healthy stock levels
- **Yellow**: At threshold
- **Red**: Low/critical stock
- **Blue**: Movement type indicators
- **Gray**: Inactive/historical data

### Mobile Responsiveness
**List View:**
- Card layout with:
  - Header: Lot No + In-Hand badge
  - Body: Godown, Item, Entry Date, Initial, Sold
  - Footer: Actions (View, Edit, Create DO)

**Form View:**
- Single column layout
- Collapsible sections (Basic Info, Quantities, Rates, Additional)
- Sticky action bar at bottom

**Drawer View:**
- Full-screen on mobile
- Swipeable tabs
- Sticky header with close button

## 🔐 Permissions

### Admin/Operations Only:
- Create Stock Lot
- Edit Stock Lot
- Delete Stock Lot
- Adjust Stock

### All Users:
- View Stock Lots
- View Movements
- Create DO from Lot
- Export Stock Lots

## 📊 Key Calculations

### In-Hand Quantity
```typescript
inHandQuantity = initialBalance - quantitySold
```

### Quantity Sold
```typescript
quantitySold = sum of all DO deductions - sum of all DO cancellations + adjustments
```

### Total Amount
```typescript
totalAmount = rate * initialBalance
// OR
totalAmount = ratePerKg * initialWeight
```

### Low Stock Detection
```typescript
isLowStock = inHandQuantity <= LOW_STOCK_THRESHOLD
```

## 🔄 Integration Points

### From Booking Module:
- When Booking status = "Gate Out Cleared"
- Auto-create Stock Lot with:
  - Lot No from Booking
  - Godown from Booking
  - Item from Booking
  - Initial Balance from Booking quantity

### To Delivery Orders Module:
- "Create DO" action prefills:
  - Lot ID
  - Lot No
  - Godown ID
  - Item ID
  - Available Quantity (In-Hand)

## 📁 File Structure

```
src/app/
├── shared/models/
│   └── stock.model.ts ✅
├── core/services/api/
│   └── stock-api.service.ts ✅
└── features/stock/
    ├── services/
    │   └── stock.facade.ts ✅
    ├── components/
    │   ├── stock-list/
    │   │   ├── stock-list.component.ts ⏳
    │   │   ├── stock-list.component.html ⏳
    │   │   └── stock-list.component.scss ⏳
    │   ├── stock-form/
    │   │   ├── stock-form.component.ts ⏳
    │   │   ├── stock-form.component.html ⏳
    │   │   └── stock-form.component.scss ⏳
    │   └── stock-detail/
    │       ├── stock-detail.component.ts ⏳
    │       ├── stock-detail.component.html ⏳
    │       └── stock-detail.component.scss ⏳
    ├── stock-routing.module.ts ⏳
    └── stock.module.ts ⏳
```

## 🚀 Next Steps

1. Build Stock List Component with board table
2. Build Stock Form Component with validation
3. Build Stock Detail Drawer with tabs
4. Add mobile responsiveness
5. Set up routing
6. Test integration with Booking and DO modules

## 📝 Notes

- All numeric fields must validate >= 0
- Computed fields (Quantity Sold, In-Hand) are never editable
- Movement history is append-only (no deletions)
- Export includes all filtered data, not just current page
- Saved views are stored in localStorage
- Column configuration is persisted per user

---

**Status:** Foundation Complete ✅ | Components In Progress ⏳
**Next:** Build Stock List Component
