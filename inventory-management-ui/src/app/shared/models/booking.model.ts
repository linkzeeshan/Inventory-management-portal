// Booking Status Enum
export enum BookingStatus {
  TTPayable = 'TTPayable',
  WaitingForDocuments = 'WaitingForDocuments',
  BankInProcess = 'BankInProcess',
  CustomsInProcess = 'CustomsInProcess',
  GateOutCleared = 'GateOutCleared',
  Cancelled = 'Cancelled'
}

// Booking Status Display Configuration
export const BookingStatusConfig = {
  [BookingStatus.TTPayable]: {
    label: 'TT Payable',
    severity: 'warning' as const,
    color: '#f59e0b'
  },
  [BookingStatus.WaitingForDocuments]: {
    label: 'Waiting for Documents',
    severity: 'info' as const,
    color: '#3b82f6'
  },
  [BookingStatus.BankInProcess]: {
    label: 'Bank In Process',
    severity: 'secondary' as const,
    color: '#6366f1'
  },
  [BookingStatus.CustomsInProcess]: {
    label: 'Customs In Process',
    severity: 'secondary' as const,
    color: '#8b5cf6'
  },
  [BookingStatus.GateOutCleared]: {
    label: 'Gate Out Cleared',
    severity: 'success' as const,
    color: '#10b981'
  },
  [BookingStatus.Cancelled]: {
    label: 'Cancelled',
    severity: 'danger' as const,
    color: '#ef4444'
  }
};

// Detention Free Days Options
export const DetentionFreeDaysOptions = [
  { label: '7 Days', value: 7 },
  { label: '14 Days', value: 14 },
  { label: '21 Days', value: 21 },
  { label: '28 Days', value: 28 }
];

// Activity/Audit Entry
export interface BookingActivity {
  id: string;
  bookingId: string;
  action: 'Created' | 'Updated' | 'StatusChanged' | 'Deleted';
  fieldName?: string;
  oldValue?: string;
  newValue?: string;
  performedBy: string;
  performedByName: string;
  performedAt: Date;
  description: string;
}

// Attachment
export interface BookingAttachment {
  id: string;
  bookingId: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  fileUrl: string;
  uploadedBy: string;
  uploadedByName: string;
  uploadedAt: Date;
  category: 'BL' | 'Invoice' | 'BankDocument' | 'Other';
}

// Main Booking Model
export interface Booking {
  id: string;
  
  // Auto-generated
  number: string;
  
  // Basic Information
  companyId: string;
  companyName: string;
  shippingLine: string;
  countryId: string;
  countryName: string;
  partyId: string;
  partyName: string;
  bookingFor: string;
  
  // Shipment/Container Information
  blNumber: string;
  blDate?: Date;
  invoiceNumber: string;
  invoiceDate?: Date;
  containerNumber: string;
  containerSize?: string;
  sealNumber?: string;
  numberOfContainer: number;
  bookingDate: Date;
  shipmentDate?: Date;
  arrivalDate?: Date;
  gateOutDate?: Date;
  
  // Agent and Bank
  agentId?: string;
  agentName?: string;
  bankId?: string;
  bankName?: string;
  ttAmount?: number;
  ttDate?: Date;
  
  // Detention Information
  detentionFreeDays?: number;
  freeTimeTo?: Date;
  
  // Commercial/Financial
  weight: number;
  price: number;
  totalAmount: number;
  commission?: number;
  
  // Document Charges
  docWeight?: number;
  docPerTonAmount?: number;
  docTotalAmount?: number;
  
  // Advance Information
  advanceAmount: number;
  advancePaid: number;
  remainingAdvance: number;
  
  // Status
  status: BookingStatus;
  
  // Additional
  remarks?: string;
  
  // Audit Fields
  createdAt: Date;
  createdBy: string;
  createdByName: string;
  updatedAt?: Date;
  updatedBy?: string;
  updatedByName?: string;
  isDeleted: boolean;
  
  // Related Data (optional, loaded on demand)
  activities?: BookingActivity[];
  attachments?: BookingAttachment[];
}

// Create/Update Request DTOs
export interface CreateBookingRequest {
  companyId: string;
  shippingLine: string;
  countryId: string;
  partyId: string;
  bookingFor: string;
  blNumber: string;
  invoiceNumber: string;
  containerNumber: string;
  numberOfContainer: number;
  bookingDate: Date | string;
  shipmentDate?: Date | string;
  arrivalDate?: Date | string;
  agentId?: string;
  bankId?: string;
  detentionFreeDays?: number;
  freeTimeTo?: Date | string;
  weight: number;
  price: number;
  totalAmount: number;
  commission?: number;
  docWeight?: number;
  docPerTonAmount?: number;
  docTotalAmount?: number;
  advanceAmount: number;
  advancePaid: number;
  remainingAdvance: number;
  status: BookingStatus;
}

export interface UpdateBookingRequest extends CreateBookingRequest {
  id: string;
}

// Filter Model
export interface BookingFilters {
  status?: BookingStatus[];
  bookingDateFrom?: Date;
  bookingDateTo?: Date;
  arrivalDateFrom?: Date;
  arrivalDateTo?: Date;
  companyId?: string;
  partyId?: string;
  countryId?: string;
  shippingLine?: string;
  agentId?: string;
  bankId?: string;
  search?: string;
}

// List Response
export interface BookingListResponse {
  items: Booking[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Status Change Request
export interface ChangeBookingStatusRequest {
  id: string;
  newStatus: BookingStatus;
  notes?: string;
}

// Saved View
export interface BookingSavedView {
  id: string;
  name: string;
  filters: BookingFilters;
  columns: string[];
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
  isDefault: boolean;
  userId: string;
}

// Column Configuration
export interface BookingColumnConfig {
  field: string;
  header: string;
  visible: boolean;
  order: number;
  width?: string;
  sortable: boolean;
  filterable: boolean;
  type?: 'text' | 'number' | 'date' | 'status' | 'currency';
}

// Default Column Configuration
export const DefaultBookingColumns: BookingColumnConfig[] = [
  { field: 'number', header: 'Number', visible: true, order: 1, width: '100px', sortable: true, filterable: true, type: 'text' },
  { field: 'companyName', header: 'Company Name', visible: true, order: 2, width: '180px', sortable: true, filterable: true, type: 'text' },
  { field: 'shippingLine', header: 'Shipping Line', visible: true, order: 3, width: '150px', sortable: true, filterable: true, type: 'text' },
  { field: 'blNumber', header: 'BL Number', visible: true, order: 4, width: '140px', sortable: true, filterable: true, type: 'text' },
  { field: 'invoiceNumber', header: 'Invoice Number', visible: true, order: 5, width: '140px', sortable: true, filterable: true, type: 'text' },
  { field: 'bookingDate', header: 'Booking Date', visible: true, order: 6, width: '130px', sortable: true, filterable: true, type: 'date' },
  { field: 'shipmentDate', header: 'Shipment Date', visible: true, order: 7, width: '130px', sortable: true, filterable: true, type: 'date' },
  { field: 'arrivalDate', header: 'Arrival Date', visible: true, order: 8, width: '130px', sortable: true, filterable: true, type: 'date' },
  { field: 'countryName', header: 'Country', visible: true, order: 9, width: '120px', sortable: true, filterable: true, type: 'text' },
  { field: 'partyName', header: 'Party', visible: true, order: 10, width: '150px', sortable: true, filterable: true, type: 'text' },
  { field: 'containerNumber', header: 'Container Number', visible: true, order: 11, width: '150px', sortable: true, filterable: true, type: 'text' },
  { field: 'numberOfContainer', header: 'Number Of Container', visible: true, order: 12, width: '100px', sortable: true, filterable: false, type: 'number' },
  { field: 'weight', header: 'Weight', visible: true, order: 13, width: '100px', sortable: true, filterable: false, type: 'number' },
  { field: 'price', header: 'Price', visible: true, order: 14, width: '120px', sortable: true, filterable: false, type: 'currency' },
  { field: 'totalAmount', header: 'Total Amount', visible: true, order: 15, width: '140px', sortable: true, filterable: false, type: 'currency' },
  { field: 'advanceAmount', header: 'Advance Amount', visible: false, order: 16, width: '140px', sortable: true, filterable: false, type: 'currency' },
  { field: 'advancePaid', header: 'Advance Paid', visible: false, order: 17, width: '140px', sortable: true, filterable: false, type: 'currency' },
  { field: 'remainingAdvance', header: 'Remaining Advance', visible: true, order: 18, width: '160px', sortable: true, filterable: false, type: 'currency' },
  { field: 'bankName', header: 'Bank', visible: false, order: 19, width: '130px', sortable: true, filterable: true, type: 'text' },
  { field: 'status', header: 'Status', visible: true, order: 20, width: '160px', sortable: true, filterable: true, type: 'status' }
];
