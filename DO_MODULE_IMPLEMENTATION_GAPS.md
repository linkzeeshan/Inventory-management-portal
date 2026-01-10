# Delivery Orders Module - Implementation Gaps & Action Plan

## Current State Analysis

### ✅ What Exists:
1. Basic DO list component with table
2. Basic DO form component (incomplete)
3. DO detail component (stub)
4. Facade service with basic CRUD
5. API service structure

### ❌ What's Missing (Critical):

#### 1. DO Form - Missing Fields & Features:
- ❌ Validity field (default 5 days)
- ❌ Buyer dropdown (currently partyId)
- ❌ Item dropdown
- ❌ Lot No dropdown (filtered by Item/Godown, showing In-Hand)
- ❌ Broker dropdown
- ❌ Godown dropdown
- ❌ Weight option (Chota Kanta / Bara Kanta / Blank)
- ❌ Stock availability display ("Available now: X")
- ❌ Quantity validation (must not exceed In-Hand)
- ❌ Inline error when quantity > In-Hand
- ❌ Auto-populate rate/packing from selected lot
- ❌ Stock integration (create movement on save)

#### 2. DO List - Missing Features:
- ❌ Missing columns: Item, Broker, Godown, Weight option
- ❌ Quick toggle filters (Expiring in 3 days, Expired, Active)
- ❌ Advanced filters (Buyer, Godown, Item, Broker, Date range)
- ❌ Cancel DO action (with stock restoration)
- ❌ Proper status badges
- ❌ Mobile card view
- ❌ Export functionality
- ❌ Column settings
- ❌ Saved views

#### 3. DO Details Drawer - Missing:
- ❌ Complete drawer implementation
- ❌ DO status display (Active/Cancelled/Expired)
- ❌ Quick actions (Edit, Cancel)
- ❌ Linked lot summary (In-Hand now, Initial, Sold total)
- ❌ All DO details display

#### 4. Critical Business Logic - Missing:
- ❌ Stock deduction on DO creation
- ❌ Stock restoration on DO cancellation
- ❌ Validity calculation (default 5 days)
- ❌ Expiry checking
- ❌ Prevent overselling validation
- ❌ Edit restrictions (only if not billed)

#### 5. Routing - Missing:
- ❌ Create route (/delivery-orders/create)
- ❌ Edit route (/delivery-orders/edit/:id)
- ❌ Navigation from list to form

## Implementation Priority

### Phase 1: Core Functionality (CRITICAL)
1. **DO Form Component - Complete Rebuild**
   - All required fields with proper types
   - Stock lot selection with availability display
   - Quantity validation against In-Hand
   - Weight option field
   - Validity calculation
   - Modern professional design (like Stock Form)

2. **Stock Integration**
   - Load available lots filtered by Item/Godown
   - Display In-Hand quantity
   - Validate quantity <= In-Hand
   - Create stock movement on DO save
   - Restore stock on DO cancel

3. **DO Routing**
   - Add create/edit routes
   - Navigation from list

### Phase 2: Enhanced Features
4. **DO List Enhancements**
   - Add missing columns
   - Quick toggle filters
   - Advanced filters
   - Cancel DO action
   - Proper status badges

5. **DO Details Drawer**
   - Complete drawer with all details
   - Status display
   - Quick actions
   - Linked lot summary

### Phase 3: Polish
6. **Mobile Responsive**
   - Card view for DO list
   - Mobile-optimized form

7. **Additional Features**
   - Export functionality
   - Column configuration
   - Saved views
   - Print/Download DO

## Technical Requirements

### Models Needed:
```typescript
interface DeliveryOrder {
  id: number;
  doNumber: string; // Auto-generated
  doDate: Date;
  validityDate: Date; // doDate + validity days
  validityDays: number; // Default 5
  buyerId: number;
  buyerName: string;
  itemId: number;
  itemName: string;
  lotId: number;
  lotNo: string;
  quantity: number;
  brokerId?: number;
  brokerName?: string;
  godownId: number;
  godownName: string;
  weightOption: 'Chota Kanta' | 'Bara Kanta' | 'Blank' | null;
  rate?: number;
  packing?: string;
  remarks?: string;
  isExpired: boolean;
  isCancelled: boolean;
  isBilled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface CreateDeliveryOrderDto {
  doDate: Date;
  validityDays: number;
  buyerId: number;
  itemId: number;
  lotId: number;
  quantity: number;
  brokerId?: number;
  godownId: number;
  weightOption?: string;
  remarks?: string;
}
```

### API Endpoints Needed:
- POST /api/delivery-orders (create + stock movement)
- PUT /api/delivery-orders/:id (update)
- DELETE /api/delivery-orders/:id (cancel + restore stock)
- GET /api/delivery-orders/:id
- GET /api/delivery-orders (with filters)
- GET /api/stock-lots/available (filtered by item/godown)

### Validation Rules:
1. Quantity must be > 0
2. Quantity must be <= Lot In-Hand quantity
3. All required fields must be filled
4. Validity days must be > 0
5. Cannot edit if DO is billed
6. Cannot cancel if DO is billed

### Stock Movement Integration:
**On DO Create:**
```
- Create StockMovement with type: DO_DEDUCTION
- quantityChange: -quantity
- referenceType: 'DO'
- referenceNo: doNumber
- Update StockLot.quantitySold += quantity
- Update StockLot.inHandQuantity -= quantity
```

**On DO Cancel:**
```
- Create StockMovement with type: DO_CANCEL
- quantityChange: +quantity
- referenceType: 'DO'
- referenceNo: doNumber
- Update StockLot.quantitySold -= quantity
- Update StockLot.inHandQuantity += quantity
```

## Design Requirements

### Form Design:
- Modern card-based layout (like Stock Form)
- Purple gradient header
- Clear section organization
- Prominent "Available: X" display
- Inline validation messages
- Disabled submit if invalid

### List Design:
- Clean table with all columns
- Color-coded status badges
- Quick action buttons
- Filter bar with toggles
- Mobile card view

### Drawer Design:
- Header with status badge
- Quick action buttons
- Organized sections
- Linked lot information

## Success Criteria

✅ User can create DO from available stock
✅ System prevents overselling
✅ Stock is automatically deducted
✅ User can cancel DO and stock is restored
✅ Validity is calculated automatically
✅ Expiring DOs are highlighted
✅ All required fields are present
✅ Form validates quantity against In-Hand
✅ Mobile responsive
✅ Professional modern design

## Next Steps

1. Create complete DO Form component
2. Implement stock integration in facade
3. Add routing for create/edit
4. Enhance DO list with filters
5. Build DO details drawer
6. Add cancel functionality
7. Test end-to-end flows
8. Add mobile responsive views
