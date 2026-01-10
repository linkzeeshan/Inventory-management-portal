// Stock Lot Model
export interface StockLot {
  id: number;
  stockLotNo: string;
  bookingId: number;
  bookingNo?: string;
  itemId: number;
  itemName?: string;
  godownId: number;
  godownName?: string;
  packingTypeId?: number;
  packingTypeName?: string;
  receivedQuantity: number;
  inHandQuantity: number;
  weightOption: WeightOption;
  grossWeight?: number;
  tareWeight?: number;
  netWeight?: number;
  status: StockStatus;
  remarks?: string;
  createdAt: Date;
  createdBy?: number;
}

export enum WeightOption {
  Gross = 'Gross',
  Tare = 'Tare',
  Net = 'Net'
}

export enum StockStatus {
  Active = 'Active',
  Depleted = 'Depleted',
  OnHold = 'OnHold'
}

export interface StockLotRequest {
  bookingId: number;
  itemId: number;
  godownId: number;
  packingTypeId?: number;
  receivedQuantity: number;
  weightOption: WeightOption;
  grossWeight?: number;
  tareWeight?: number;
  netWeight?: number;
  remarks?: string;
}

export interface StockMovement {
  id: number;
  stockLotId: number;
  movementType: MovementType;
  referenceType?: string;
  referenceId?: number;
  quantity: number;
  balanceAfter: number;
  remarks?: string;
  createdAt: Date;
  createdByName?: string;
}

export enum MovementType {
  Receipt = 'Receipt',
  Delivery = 'Delivery',
  Adjustment = 'Adjustment',
  Transfer = 'Transfer'
}
