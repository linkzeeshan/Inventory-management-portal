export interface DeliveryOrder {
  id: string;
  doNumber: string;
  doDate: Date;
  validityDate: Date;
  buyerId: string;
  buyerName: string;
  itemId: string;
  itemName: string;
  lotId: string;
  lotNo: string;
  quantity: number;
  brokerId?: string;
  brokerName?: string;
  godownId: string;
  godownName: string;
  weightOption: 'Chota Kanta' | 'Bara Kanta' | 'Blank';
  status: DOStatus;
  isBilled: boolean;
  isExpired: boolean;
  daysUntilExpiry: number;
  lotInHandAtCreation: number;
  lotInHandCurrent?: number;
  createdBy?: string;
  createdAt?: Date;
  updatedBy?: string;
  updatedAt?: Date;
  cancelledBy?: string;
  cancelledAt?: Date;
  cancellationReason?: string;
}

export enum DOStatus {
  Active = 'ACTIVE',
  Cancelled = 'CANCELLED',
  Expired = 'EXPIRED',
  Billed = 'BILLED'
}

export const DOStatusConfig: Record<DOStatus, { label: string; severity: 'success' | 'secondary' | 'info' | 'warning' | 'danger' | 'contrast'; icon: string }> = {
  [DOStatus.Active]: {
    label: 'Active',
    severity: 'success',
    icon: 'pi-check-circle'
  },
  [DOStatus.Cancelled]: {
    label: 'Cancelled',
    severity: 'danger',
    icon: 'pi-times-circle'
  },
  [DOStatus.Expired]: {
    label: 'Expired',
    severity: 'warning',
    icon: 'pi-exclamation-triangle'
  },
  [DOStatus.Billed]: {
    label: 'Billed',
    severity: 'info',
    icon: 'pi-file'
  }
};

export interface DOFilters {
  search?: string;
  buyerId?: string;
  godownId?: string;
  itemId?: string;
  brokerId?: string;
  doDateFrom?: Date;
  doDateTo?: Date;
  status?: DOStatus;
  expiringSoon?: boolean;
  expired?: boolean;
  active?: boolean;
}

export interface DOListState {
  orders: DeliveryOrder[];
  total: number;
  loading: boolean;
  selectedOrder: DeliveryOrder | null;
  drawerOpen: boolean;
  filters: DOFilters;
  pageRequest: {
    page: number;
    pageSize: number;
    sortField: string;
    sortOrder: 'asc' | 'desc';
  };
}

export interface DOActivity {
  id: string;
  doId: string;
  action: string;
  description: string;
  userId: string;
  userName: string;
  timestamp: Date;
  metadata?: any;
}

export interface DOColumnConfig {
  field: string;
  header: string;
  visible: boolean;
  sortable: boolean;
  width?: string;
}

export interface DOSavedView {
  id: string;
  name: string;
  filters: DOFilters;
  columns: DOColumnConfig[];
  sortField: string;
  sortOrder: 'asc' | 'desc';
  isDefault?: boolean;
}

export interface LotAvailability {
  lotId: string;
  lotNo: string;
  inHandQuantity: number;
  initialBalance: number;
  quantitySold: number;
  packing?: string;
  rate?: number;
  godownId: string;
  godownName: string;
  itemId: string;
  itemName: string;
}

export const DEFAULT_DO_COLUMNS: DOColumnConfig[] = [
  { field: 'doNumber', header: 'DO Number', visible: true, sortable: true, width: '130px' },
  { field: 'doDate', header: 'DO Date', visible: true, sortable: true, width: '120px' },
  { field: 'validityDate', header: 'Validity', visible: true, sortable: true, width: '120px' },
  { field: 'daysUntilExpiry', header: 'Days Left', visible: true, sortable: true, width: '100px' },
  { field: 'buyerName', header: 'Buyer', visible: true, sortable: true, width: '150px' },
  { field: 'itemName', header: 'Item', visible: true, sortable: true, width: '150px' },
  { field: 'lotNo', header: 'Lot No', visible: true, sortable: true, width: '120px' },
  { field: 'quantity', header: 'Quantity', visible: true, sortable: true, width: '100px' },
  { field: 'brokerName', header: 'Broker', visible: true, sortable: true, width: '130px' },
  { field: 'godownName', header: 'Godown', visible: true, sortable: true, width: '130px' },
  { field: 'weightOption', header: 'Weight Option', visible: true, sortable: false, width: '130px' },
  { field: 'status', header: 'Status', visible: true, sortable: true, width: '110px' }
];

export const DEFAULT_VALIDITY_DAYS = 5;
export const EXPIRING_SOON_THRESHOLD = 3;

export interface CreateDODto {
  doDate: Date;
  validityDays?: number;
  buyerId: string;
  itemId: string;
  lotId: string;
  quantity: number;
  brokerId?: string;
  godownId: string;
  weightOption: 'Chota Kanta' | 'Bara Kanta' | 'Blank';
}

export interface UpdateDODto extends Partial<CreateDODto> {
  id: string;
}

export interface CancelDODto {
  id: string;
  reason: string;
}

export function calculateDaysUntilExpiry(validityDate: Date): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const validity = new Date(validityDate);
  validity.setHours(0, 0, 0, 0);
  const diffTime = validity.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function isExpiringSoon(validityDate: Date): boolean {
  const daysLeft = calculateDaysUntilExpiry(validityDate);
  return daysLeft <= EXPIRING_SOON_THRESHOLD && daysLeft >= 0;
}

export function isExpired(validityDate: Date): boolean {
  const daysLeft = calculateDaysUntilExpiry(validityDate);
  return daysLeft < 0;
}

export function getExpiryBadgeSeverity(daysLeft: number): 'success' | 'warning' | 'danger' {
  if (daysLeft < 0) return 'danger';
  if (daysLeft <= EXPIRING_SOON_THRESHOLD) return 'warning';
  return 'success';
}

export function getExpiryLabel(daysLeft: number): string {
  if (daysLeft < 0) return `Expired ${Math.abs(daysLeft)} days ago`;
  if (daysLeft === 0) return 'Expires today';
  if (daysLeft === 1) return 'Expires tomorrow';
  return `${daysLeft} days left`;
}
