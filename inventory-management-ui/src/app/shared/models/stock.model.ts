export interface StockLot {
  id: string;
  lotNo: string;
  entryDate: Date;
  godownId: string;
  godownName: string;
  itemId: string;
  itemName: string;
  itemDescription?: string;
  initialBalance: number;
  initialWeight?: number;
  quantitySold: number;
  inHandQuantity: number;
  packing: 'CTN' | 'Bag';
  packingType?: string;
  rate: number;
  rateCount?: number;
  ratePerKg?: number;
  totalAmount: number;
  comments?: string;
  isLowStock?: boolean;
  createdBy?: string;
  createdAt?: Date;
  updatedBy?: string;
  updatedAt?: Date;
}

export interface StockMovement {
  id: string;
  lotId: string;
  lotNo: string;
  type: StockMovementType;
  referenceNo?: string;
  referenceType?: 'DO' | 'Adjustment' | 'Return';
  date: Date;
  quantityChange: number;
  quantityBefore: number;
  quantityAfter: number;
  remarks?: string;
  userId: string;
  userName: string;
  createdAt: Date;
}

export enum StockMovementType {
  DODeduction = 'DO_DEDUCTION',
  DOCancel = 'DO_CANCEL',
  Adjustment = 'ADJUSTMENT',
  Return = 'RETURN',
  Initial = 'INITIAL'
}

export const StockMovementTypeConfig: Record<StockMovementType, { label: string; icon: string; color: string }> = {
  [StockMovementType.DODeduction]: {
    label: 'DO Deduction',
    icon: 'pi-minus-circle',
    color: '#ef4444'
  },
  [StockMovementType.DOCancel]: {
    label: 'DO Cancel',
    icon: 'pi-undo',
    color: '#f59e0b'
  },
  [StockMovementType.Adjustment]: {
    label: 'Adjustment',
    icon: 'pi-pencil',
    color: '#3b82f6'
  },
  [StockMovementType.Return]: {
    label: 'Return',
    icon: 'pi-replay',
    color: '#10b981'
  },
  [StockMovementType.Initial]: {
    label: 'Initial Stock',
    icon: 'pi-plus-circle',
    color: '#6366f1'
  }
};

export interface StockFilters {
  search?: string;
  godownId?: string;
  itemId?: string;
  packing?: 'CTN' | 'Bag';
  entryDateFrom?: Date;
  entryDateTo?: Date;
  inHandOnly?: boolean;
  lowStockOnly?: boolean;
}

export interface StockListState {
  lots: StockLot[];
  total: number;
  loading: boolean;
  selectedLot: StockLot | null;
  drawerOpen: boolean;
  drawerTab: 'details' | 'movements' | 'activity';
  filters: StockFilters;
  pageRequest: {
    page: number;
    pageSize: number;
    sortField: string;
    sortOrder: 'asc' | 'desc';
  };
}

export interface StockActivity {
  id: string;
  lotId: string;
  action: string;
  description: string;
  userId: string;
  userName: string;
  timestamp: Date;
  metadata?: any;
}

export interface StockColumnConfig {
  field: string;
  header: string;
  visible: boolean;
  sortable: boolean;
  width?: string;
}

export interface StockSavedView {
  id: string;
  name: string;
  filters: StockFilters;
  columns: StockColumnConfig[];
  sortField: string;
  sortOrder: 'asc' | 'desc';
  isDefault?: boolean;
}

export const DEFAULT_STOCK_COLUMNS: StockColumnConfig[] = [
  { field: 'lotNo', header: 'Lot No', visible: true, sortable: true, width: '120px' },
  { field: 'entryDate', header: 'Entry Date', visible: true, sortable: true, width: '120px' },
  { field: 'godownName', header: 'Godown', visible: true, sortable: true, width: '150px' },
  { field: 'itemName', header: 'Item', visible: true, sortable: true, width: '180px' },
  { field: 'itemDescription', header: 'Description', visible: true, sortable: false, width: '200px' },
  { field: 'initialBalance', header: 'Initial Balance', visible: true, sortable: true, width: '130px' },
  { field: 'initialWeight', header: 'Initial Weight', visible: false, sortable: true, width: '130px' },
  { field: 'quantitySold', header: 'Qty Sold', visible: true, sortable: true, width: '110px' },
  { field: 'inHandQuantity', header: 'In Hand', visible: true, sortable: true, width: '110px' },
  { field: 'packing', header: 'Packing', visible: true, sortable: true, width: '100px' },
  { field: 'packingType', header: 'Packing Type', visible: false, sortable: false, width: '120px' },
  { field: 'rate', header: 'Rate', visible: true, sortable: true, width: '100px' },
  { field: 'rateCount', header: 'Rate Count', visible: false, sortable: true, width: '110px' },
  { field: 'ratePerKg', header: 'Rate/KG', visible: false, sortable: true, width: '100px' },
  { field: 'totalAmount', header: 'Total Amount', visible: true, sortable: true, width: '130px' },
  { field: 'comments', header: 'Comments', visible: false, sortable: false, width: '200px' }
];

export const LOW_STOCK_THRESHOLD = 10;
