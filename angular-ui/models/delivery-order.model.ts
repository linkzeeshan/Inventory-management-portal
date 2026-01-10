// Delivery Order Model
export interface DeliveryOrder {
  id: number;
  doNo: string;
  doDate: Date;
  stockLotId: number;
  stockLotNo?: string;
  partyId: number;
  partyName?: string;
  deliveryQuantity: number;
  vehicleNo?: string;
  driverName?: string;
  driverContact?: string;
  status: DeliveryOrderStatus;
  remarks?: string;
  createdAt: Date;
  createdBy?: number;
  cancelledAt?: Date;
  cancelledBy?: number;
  cancellationReason?: string;
}

export enum DeliveryOrderStatus {
  Pending = 'Pending',
  InProgress = 'InProgress',
  Completed = 'Completed',
  Cancelled = 'Cancelled'
}

export interface DeliveryOrderRequest {
  doDate: Date;
  stockLotId: number;
  partyId: number;
  deliveryQuantity: number;
  vehicleNo?: string;
  driverName?: string;
  driverContact?: string;
  remarks?: string;
}

export interface CancelDeliveryOrderRequest {
  reason: string;
}

export interface AvailableStock {
  stockLotId: number;
  stockLotNo: string;
  itemName: string;
  godownName: string;
  availableQuantity: number;
}
