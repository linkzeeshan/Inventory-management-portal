// API Response Models

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: string[];
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface PaginationParams {
  pageNumber: number;
  pageSize: number;
  searchTerm?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface DashboardStats {
  totalBookings: number;
  activeBookings: number;
  totalStockLots: number;
  inHandQuantity: number;
  pendingDeliveryOrders: number;
  completedDeliveryOrders: number;
  totalInvoices: number;
  totalRevenue: number;
  pendingPayments: number;
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string | string[];
  borderWidth?: number;
}

export interface AuditLog {
  id: number;
  entityType: string;
  entityId: number;
  action: string;
  fieldName?: string;
  oldValue?: string;
  newValue?: string;
  changedAt: Date;
  changedBy?: string;
  ipAddress?: string;
}

export interface SelectOption {
  value: any;
  label: string;
  disabled?: boolean;
}

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  type?: 'text' | 'number' | 'date' | 'badge' | 'actions';
  width?: string;
}

export interface TableAction {
  icon: string;
  label: string;
  color?: string;
  action: (row: any) => void;
  visible?: (row: any) => boolean;
}
