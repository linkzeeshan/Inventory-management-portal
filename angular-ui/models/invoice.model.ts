// Invoice Model
export interface Invoice {
  id: number;
  invoiceNo: string;
  invoiceDate: Date;
  partyId: number;
  partyName?: string;
  dueDate?: Date;
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;
  status: InvoiceStatus;
  remarks?: string;
  createdAt: Date;
  createdBy?: number;
  items?: InvoiceItem[];
  charges?: InvoiceCharge[];
}

export enum InvoiceStatus {
  Draft = 'Draft',
  Sent = 'Sent',
  PartiallyPaid = 'PartiallyPaid',
  Paid = 'Paid',
  Overdue = 'Overdue',
  Cancelled = 'Cancelled'
}

export interface InvoiceItem {
  id: number;
  invoiceId: number;
  deliveryOrderId?: number;
  itemId: number;
  itemName?: string;
  description?: string;
  quantity: number;
  ratePerUnit: number;
  amount: number;
}

export interface InvoiceCharge {
  id: number;
  invoiceId: number;
  chargeType: ChargeType;
  amount: number;
  description?: string;
}

export enum ChargeType {
  Weight = 'Weight',
  Tulai = 'Tulai',
  Plastic = 'Plastic',
  Bardana = 'Bardana',
  Cartage = 'Cartage',
  Other = 'Other'
}

export interface InvoiceRequest {
  invoiceDate: Date;
  partyId: number;
  dueDate?: Date;
  remarks?: string;
  items: InvoiceItemRequest[];
  charges: InvoiceChargeRequest[];
}

export interface InvoiceItemRequest {
  deliveryOrderId?: number;
  itemId: number;
  description?: string;
  quantity: number;
  ratePerUnit: number;
}

export interface InvoiceChargeRequest {
  chargeType: ChargeType;
  amount: number;
  description?: string;
}
