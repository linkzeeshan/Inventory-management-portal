// Booking Model
export interface Booking {
  id: number;
  bookingNo: string;
  bookingDate: Date;
  companyId: number;
  companyName?: string;
  shippingLineId: number;
  shippingLineName?: string;
  containerNo: string;
  containerSize: string;
  sealNo?: string;
  vesselName?: string;
  voyageNo?: string;
  portOfLoading?: string;
  portOfDischarge?: string;
  eta?: Date;
  status: BookingStatus;
  remarks?: string;
  createdAt: Date;
  createdBy?: number;
  updatedAt?: Date;
  updatedBy?: number;
}

export enum BookingStatus {
  Pending = 'Pending',
  Confirmed = 'Confirmed',
  InTransit = 'InTransit',
  Arrived = 'Arrived',
  Completed = 'Completed',
  Cancelled = 'Cancelled'
}

export interface BookingRequest {
  bookingDate: Date;
  companyId: number;
  shippingLineId: number;
  containerNo: string;
  containerSize: string;
  sealNo?: string;
  vesselName?: string;
  voyageNo?: string;
  portOfLoading?: string;
  portOfDischarge?: string;
  eta?: Date;
  remarks?: string;
}

export interface BookingStatusChangeRequest {
  status: BookingStatus;
  remarks?: string;
}
