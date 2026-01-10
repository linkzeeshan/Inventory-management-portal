// Master Data Models

export interface Company {
  id: number;
  name: string;
  code: string;
  address?: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  isActive: boolean;
}

export interface ShippingLine {
  id: number;
  name: string;
  code: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  isActive: boolean;
}

export interface Country {
  id: number;
  name: string;
  code: string;
  isActive: boolean;
}

export interface Party {
  id: number;
  name: string;
  code: string;
  address?: string;
  city?: string;
  countryId?: number;
  countryName?: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  taxId?: string;
  creditLimit?: number;
  isActive: boolean;
}

export interface Agent {
  id: number;
  name: string;
  code: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  commissionRate?: number;
  isActive: boolean;
}

export interface Bank {
  id: number;
  name: string;
  code: string;
  branch?: string;
  accountNo?: string;
  ifscCode?: string;
  swiftCode?: string;
  isActive: boolean;
}

export interface Godown {
  id: number;
  name: string;
  code: string;
  location?: string;
  capacity?: number;
  incharge?: string;
  phone?: string;
  isActive: boolean;
}

export interface Item {
  id: number;
  name: string;
  code: string;
  description?: string;
  unit: string;
  hsn?: string;
  isActive: boolean;
}

export interface Broker {
  id: number;
  name: string;
  code: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  commissionRate?: number;
  isActive: boolean;
}

export interface PackingType {
  id: number;
  name: string;
  description?: string;
  isActive: boolean;
}

// Generic request for master data
export interface MasterDataRequest {
  name: string;
  code: string;
  [key: string]: any;
}
