// Table configuration models
export interface TableColumn {
  field: string;
  header: string;
  sortable?: boolean;
  filterable?: boolean;
  hidden?: boolean;
  width?: string;
  type?: 'text' | 'number' | 'date' | 'status' | 'actions' | 'badge';
  pipe?: string;
}

export interface TableConfig {
  columns: TableColumn[];
  paginator?: boolean;
  rows?: number;
  rowsPerPageOptions?: number[];
  lazy?: boolean;
  selectionMode?: 'single' | 'multiple' | null;
  showGridlines?: boolean;
  responsive?: boolean;
}

export interface TableAction {
  label: string;
  icon: string;
  command: (row: any) => void;
  visible?: (row: any) => boolean;
  disabled?: (row: any) => boolean;
  severity?: 'success' | 'info' | 'warning' | 'danger' | 'secondary';
}

export interface PageRequest {
  page: number;
  pageSize: number;
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: Record<string, any>;
  search?: string;
}

export interface PageResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
