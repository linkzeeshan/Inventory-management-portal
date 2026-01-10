# Delivery Order Module Implementation - Complete Guide

## Overview
DO board that makes it easy to issue DOs from stock, enforces validity (default 5 days), and prevents overselling with real-time stock validation.

## ✅ Completed Components

### 1. Data Models (`delivery-order.model.ts`)
- **DeliveryOrder Interface**: Complete DO data structure with expiry tracking
- **DOStatus Enum**: Active, Cancelled, Expired, Billed
- **DOFilters Interface**: Comprehensive filtering including expiry states
- **LotAvailability Interface**: Real-time stock availability checking
- **DOColumnConfig**: Column configuration for board table
- **DOSavedView**: Saved view management
- **Helper Functions**:
  - `calculateDaysUntilExpiry()` - Calculate days until expiry
  - `isExpiringSoon()` - Check if DO expires within threshold (3 days)
  - `isExpired()` - Check if DO is expired
  - `getExpiryBadgeSeverity()` - Get badge color based on days left
  - `getExpiryLabel()` - Get human-readable expiry label

### 2. Delivery Order API Service (`delivery-orders-api.service.ts`)
**Endpoints:**
- `getDeliveryOrders(pageRequest)` - Paginated DO list
- `getDeliveryOrderById(id)` - Single DO details
- `createDeliveryOrder(dto)` - Create new DO (deducts stock immediately)
- `updateDeliveryOrder(dto)` - Update DO (only if not billed)
- `cancelDeliveryOrder(dto)` - Cancel DO (restores stock)
- `deleteDeliveryOrder(id)` - Delete DO
- `getActiveDOs(request)` - Filter for active DOs
- `getExpiringSoon(request)` - Filter for DOs expiring in 3 days
- `getExpiredDOs(request)` - Filter for expired DOs
- `getByStockLot(lotId, request)` - Filter by lot
- `getByBuyer(buyerId, request)` - Filter by buyer
- `getDOActivities(doId)` - DO activity log
- `checkLotAvailability(lotId)` - Check current lot availability
- `getLotsByItemAndGodown(itemId, godownId)` - Get available lots
- `validateDOQuantity(lotId, quantity, excludeDOId)` - Validate quantity before save
- `exportDeliveryOrders(filters)` - Export to Excel
- `printDO(id)` - Print/Download DO PDF

### 3. Delivery Order Facade Service (`delivery-orders.facade.ts`)
**State Management:**
- DO list with pagination
- Filters (buyer, godown, item, broker, date range, expiry states)
- Selected DO with drawer state
- Activities
- Lot availability checking
- Column configuration
- Saved views

**Key Methods:**
- `loadDeliveryOrders()` - Load DOs with filters
- `setQuickFilter(type)` - Quick toggles (All/Expiring Soon/Expired/Active)
- `selectOrder(order)` - Open DO detail drawer
- `checkLotAvailability(lotId)` - Real-time availability check
- `getLotsByItemAndGodown(itemId, godownId)` - Get available lots for selection
- `validateDOQuantity(lotId, quantity, excludeDOId)` - Validate before save
- `createDeliveryOrder(dto)` - Create new DO with stock deduction
- `updateDeliveryOrder(dto)` - Update DO (only if not billed)
- `cancelDeliveryOrder(dto)` - Cancel DO and restore stock
- `deleteDeliveryOrder(id)` - Delete DO
- `printDO(id)` - Print/Download DO
- `canEditDO(order)` - Check if DO can be edited
- `canCancelDO(order)` - Check if DO can be cancelled
- `exportDeliveryOrders()` - Export filtered DOs
- `saveView(view)` / `loadView(view)` / `deleteSavedView(id)` - View management
- `updateColumns(columns)` / `resetColumns()` - Column management

## 📋 Required Components to Build

### 1. DO List Component (`delivery-orders-list.component.ts/html/scss`)

**Features:**
- Top bar with "Delivery Orders" title
- New DO button
- Export, Column settings, Saved views buttons
- FilterBar with search + filters + chips + clear
- Quick toggles: **Expiring in 3 days** | **Expired** | **Active**
- BoardTable with sticky header, server paging
- Row actions: View, Edit (if not billed), Cancel DO, Print/Download
- Mobile: Card list view with expiry badges

**Columns:**
- DO Number (auto, sequential, sticky)
- DO Date
- Validity (date)
- Days Left (computed, **prominent badge with color coding**)
- Buyer
- Item
- Lot No
- Quantity
- Broker
- Godown
- Weight Option (Chota Kanta / Bara Kanta / Blank)
- Status

**Key UI Rules:**
- Days Left badge must be prominent with color coding:
  - **Green**: > 3 days
  - **Yellow**: 1-3 days (expiring soon)
  - **Red**: Expired
- Expired DOs have distinct visual treatment
- Edit action only available if not billed
- Cancel action only available if active and not billed

### 2. DO Form Component (`delivery-order-form.component.ts/html/scss`)

**Form Fields:**
- DO Number (readonly, auto-generated)
- DO Date (required)
- Validity (default 5 days, editable)
- Buyer (dropdown, required)
- Item (dropdown, required)
- Lot No (dropdown filtered by Item/Godown, required)
  - **Shows In-Hand quantity next to each lot**
  - **Shows Packing (optional)**
  - **Shows Rate (optional)**
- Quantity (required, numeric > 0)
  - **Shows "Available now: X" inline**
  - **Inline validation: Block if Quantity > In-Hand**
  - **Suggest max if user enters too much**
- Broker (dropdown, optional)
- Godown (dropdown, required)
- Weight Option (dropdown: Chota Kanta / Bara Kanta / Blank)

**Critical Form Behavior:**

1. **Lot Selection:**
   ```typescript
   onLotSelect(lotId: string) {
     // Show In-Hand quantity
     // Show Packing
     // Show Rate
     // Enable quantity field
   }
   ```

2. **Quantity Validation (CRITICAL):**
   ```typescript
   validateQuantity(quantity: number) {
     if (quantity > lotInHand) {
       // Show inline error
       // Suggest max: "Maximum available: {lotInHand}"
       // Block submit
       return false;
     }
     return true;
   }
   ```

3. **On Save:**
   - Validate quantity <= In-Hand
   - Create DO
   - **Immediately create Stock Movement (deduct/reserve)**
   - Navigate to DO list or detail

4. **On Cancel DO:**
   - Confirm action
   - Cancel DO
   - **Immediately reverse Stock Movement (restore quantity)**
   - Update DO status to Cancelled
   - Refresh list

**UX Details:**
- Show "Available now: X" next to Quantity field
- If user enters too much, show inline error: "Quantity exceeds available stock. Maximum: X"
- Disable submit if validation fails
- Mobile: One column, section cards collapsible, sticky Save/Cancel bar

### 3. DO Detail Drawer (`delivery-order-detail.component.ts/html/scss`)

**Header:**
- DO Number + Status badge (Active/Cancelled/Expired)
- Days Left badge (if active)
- Quick actions: Edit (if allowed), Cancel (if allowed), Print

**Details Section:**
- DO Number
- DO Date
- Validity Date
- Days Until Expiry (with color coding)
- Buyer
- Item
- Lot No (clickable - navigate to lot detail)
- Quantity
- Broker
- Godown
- Weight Option
- Status
- Created By/At
- Updated By/At
- If Cancelled: Cancelled By/At, Cancellation Reason

**Linked Lot Summary (MUST HAVE):**
```
Lot: {lotNo}
├─ In-Hand Now (after this DO): {currentInHand}
├─ Initial Balance: {initialBalance}
└─ Total Sold: {quantitySold}
```

**Activity Tab:**
- Activity timeline
- User actions (created, updated, cancelled)
- Stock movements related to this DO
- Timestamps

## 🎨 UI/UX Guidelines

### Visual Hierarchy
1. **Days Left Badge** - Most prominent (large badge, color-coded)
   - Green (> 3 days): Healthy
   - Yellow (1-3 days): Warning - Expiring Soon
   - Red (< 0 days): Danger - Expired

2. **DO Number** - Secondary prominence (sticky column)

3. **Status Indicators**
   - Active: Green check
   - Cancelled: Red X
   - Expired: Yellow warning
   - Billed: Blue file icon

### Color Coding
- **Green**: Active with time remaining
- **Yellow**: Expiring soon (≤ 3 days)
- **Red**: Expired
- **Blue**: Billed
- **Gray**: Cancelled

### Stock Validation UX
**Good Example:**
```
Quantity: [____100____]
Available now: 150 ✓
```

**Error Example:**
```
Quantity: [____200____]
Available now: 150 ✗
⚠ Quantity exceeds available stock. Maximum: 150
[Use Maximum] button
```

### Mobile Responsiveness
**List View:**
- Card layout with:
  - Header: DO Number + Days Left badge
  - Body: Buyer, Lot, Qty, Godown
  - Footer: Actions (View, Edit, Cancel, Print)

**Form View:**
- Single column layout
- Collapsible sections (Basic Info, Stock Details, Additional)
- Sticky action bar at bottom
- Prominent "Available: X" display

**Drawer View:**
- Full-screen on mobile
- Swipeable tabs
- Sticky header with close button

## 🔐 Permissions

### All Users:
- View Delivery Orders
- Create DO
- View Activities
- Export DOs
- Print DOs

### Admin/Operations Only:
- Edit DO (only if not billed)
- Cancel DO (only if active and not billed)
- Delete DO

## 📊 Key Calculations & Validations

### Validity Date
```typescript
validityDate = doDate + validityDays (default 5)
```

### Days Until Expiry
```typescript
daysUntilExpiry = Math.ceil((validityDate - today) / (1000 * 60 * 60 * 24))
```

### Expiring Soon Check
```typescript
isExpiringSoon = daysUntilExpiry <= 3 && daysUntilExpiry >= 0
```

### Expired Check
```typescript
isExpired = daysUntilExpiry < 0
```

### Quantity Validation (CRITICAL)
```typescript
// Before save
available = lotInHand - sumOfActiveDOsForLot (excluding current DO if editing)
valid = quantity <= available

// If invalid
showError("Quantity exceeds available stock. Maximum: " + available)
blockSubmit()
```

### Stock Movement on Create
```typescript
// When DO is created
stockMovement = {
  type: 'DO_DEDUCTION',
  lotId: dto.lotId,
  quantity: -dto.quantity,
  referenceType: 'DO',
  referenceId: newDO.id,
  date: dto.doDate
}
```

### Stock Movement on Cancel
```typescript
// When DO is cancelled
stockMovement = {
  type: 'DO_CANCEL',
  lotId: do.lotId,
  quantity: +do.quantity,
  referenceType: 'DO',
  referenceId: do.id,
  date: today
}
```

## 🔄 Integration Points

### From Stock Module:
- "Create DO" action from Stock List/Detail
- Prefills:
  - Lot ID
  - Lot No
  - Godown ID
  - Item ID
  - Shows available In-Hand quantity

### To Stock Module:
- Every DO creation/cancellation creates Stock Movement
- Stock Movement updates lot's In-Hand quantity
- Lot detail shows all related DOs

### To Invoices Module:
- When DO is billed, status changes to 'BILLED'
- Billed DOs cannot be edited or cancelled
- Invoice references DO Number

## 🚨 Critical Business Rules

1. **Prevent Overselling:**
   - Always validate quantity against current In-Hand
   - Consider all active DOs for the lot
   - Block save if quantity exceeds available

2. **Stock Movement Integrity:**
   - DO creation MUST create Stock Movement (deduction)
   - DO cancellation MUST create Stock Movement (restoration)
   - Movements are append-only (never deleted)

3. **Edit Restrictions:**
   - Cannot edit if billed
   - Cannot edit if cancelled
   - Cannot edit if expired (optional - business decision)
   - Quantity changes must re-validate against stock

4. **Cancel Restrictions:**
   - Cannot cancel if billed
   - Cannot cancel if already cancelled
   - Cancellation MUST restore stock immediately

5. **Expiry Enforcement:**
   - Default validity: 5 days
   - Auto-mark as expired when validity date passes
   - Expired DOs should be highlighted in list
   - Consider auto-notifications for expiring DOs

## 📁 File Structure

```
src/app/
├── shared/models/
│   └── delivery-order.model.ts ✅
├── core/services/api/
│   └── delivery-orders-api.service.ts ✅
└── features/delivery-orders/
    ├── services/
    │   └── delivery-orders.facade.ts ✅
    ├── components/
    │   ├── delivery-orders-list/
    │   │   ├── delivery-orders-list.component.ts ⏳
    │   │   ├── delivery-orders-list.component.html ⏳
    │   │   └── delivery-orders-list.component.scss ⏳
    │   ├── delivery-order-form/
    │   │   ├── delivery-order-form.component.ts ⏳
    │   │   ├── delivery-order-form.component.html ⏳
    │   │   └── delivery-order-form.component.scss ⏳
    │   └── delivery-order-detail/
    │       ├── delivery-order-detail.component.ts ⏳
    │       ├── delivery-order-detail.component.html ⏳
    │       └── delivery-order-detail.component.scss ⏳
    ├── delivery-orders-routing.module.ts ⏳
    └── delivery-orders.module.ts ⏳
```

## 🚀 Implementation Steps

1. ✅ Create DO data models with expiry helpers
2. ✅ Create DO API service with stock validation
3. ✅ Create DO Facade service with state management
4. ⏳ Build DO List Component with expiry filters
5. ⏳ Build DO Form Component with stock validation
6. ⏳ Build DO Detail Drawer with lot summary
7. ⏳ Add mobile responsiveness
8. ⏳ Set up routing
9. ⏳ Test stock integration (create/cancel flows)
10. ⏳ Test expiry tracking and notifications

## 📝 Testing Checklist

### Stock Validation Tests:
- [ ] Cannot create DO with quantity > In-Hand
- [ ] Inline error shows when quantity exceeds available
- [ ] "Use Maximum" button sets quantity to available
- [ ] Multiple DOs for same lot correctly reduce available
- [ ] Editing DO re-validates against current stock

### Stock Movement Tests:
- [ ] Creating DO creates Stock Movement (deduction)
- [ ] Cancelling DO creates Stock Movement (restoration)
- [ ] Stock In-Hand updates immediately
- [ ] Movement history shows in lot detail

### Expiry Tests:
- [ ] Default validity is 5 days
- [ ] Days left calculates correctly
- [ ] Expiring soon filter works (≤ 3 days)
- [ ] Expired filter works (< 0 days)
- [ ] Badge colors match expiry state
- [ ] Expired DOs are visually distinct

### Permission Tests:
- [ ] Cannot edit billed DO
- [ ] Cannot cancel billed DO
- [ ] Cannot cancel cancelled DO
- [ ] Edit button hidden when not allowed
- [ ] Cancel button hidden when not allowed

## 🎯 Success Criteria

1. **Zero Overselling**: Impossible to create DO with quantity > available
2. **Stock Integrity**: Every DO action correctly updates stock
3. **Expiry Visibility**: Clear visual indication of expiring/expired DOs
4. **User Confidence**: "Available now: X" gives immediate feedback
5. **Error Prevention**: Inline validation prevents invalid submissions
6. **Audit Trail**: Complete activity log for every DO

---

**Status:** Foundation Complete ✅ | Components In Progress ⏳
**Next:** Build DO List Component with expiry tracking
**Critical:** Stock validation must be bulletproof - no overselling allowed!
