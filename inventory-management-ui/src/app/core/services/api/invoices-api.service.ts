import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { PageRequest, PageResponse } from '../../../shared/models/table.model';
import { MockApiAdapterService } from './mock-api-adapter.service';

export interface Invoice {
  id: number;
  invoiceNumber: string;
  invoiceDate: Date;
  deliveryOrderId: number;
  doNumber: string;
  buyerId: number;
  buyerName: string;
  partyId?: number;
  partyName: string;
  subtotal: number;
  totalCharges: number;
  grandTotal: number;
  totalAmount: number;
  paymentStatus: 'Paid' | 'Unpaid' | 'Partial';
  paidAmount: number;
  balanceAmount: number;
  items: InvoiceItem[];
  charges: InvoiceCharge[];
  remarks?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface InvoiceItem {
  id: number;
  itemId: number;
  itemName: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface InvoiceCharge {
  id: number;
  chargeType: 'Weight' | 'Tulai' | 'Plastic' | 'Bardana' | 'Cartage' | 'Other';
  description: string;
  amount: number;
}

export interface CreateInvoiceDto {
  invoiceDate: Date;
  deliveryOrderId: number;
  buyerId: number;
  items: CreateInvoiceItemDto[];
  charges: CreateInvoiceChargeDto[];
}

export interface CreateInvoiceItemDto {
  itemId: number;
  quantity: number;
  rate: number;
}

export interface CreateInvoiceChargeDto {
  chargeType: string;
  description: string;
  amount: number;
}

export interface UpdateInvoiceDto {
  // Add properties for updating an invoice
}

@Injectable({
  providedIn: 'root'
})
export class InvoicesApiService extends BaseApiService {
  protected endpoint = '/invoices';

  constructor(
    protected override http: HttpClient,
    private mockAdapter: MockApiAdapterService
  ) {
    super(http);
  }

  getInvoices(pageRequest?: PageRequest): Observable<PageResponse<Invoice>> {
    const params = pageRequest ? this.buildParams(pageRequest) : undefined;
    return this.mockAdapter.callApi(
      this.http.get<PageResponse<Invoice>>(`${this.baseUrl}${this.endpoint}`, { params }),
      () => this.mockAdapter.getMockDataService().getInvoices(pageRequest?.page, pageRequest?.pageSize)
    );
  }

  createInvoice(invoice: CreateInvoiceDto): Observable<Invoice> {
    return this.mockAdapter.callApi(
      this.http.post<Invoice>(`${this.baseUrl}${this.endpoint}`, invoice),
      () => this.mockAdapter.getMockDataService().createInvoice(invoice)
    );
  }

  updateInvoice(id: number, invoice: UpdateInvoiceDto): Observable<Invoice> {
    return this.mockAdapter.callApi(
      this.http.put<Invoice>(`${this.baseUrl}${this.endpoint}/${id}`, invoice),
      () => this.mockAdapter.getMockDataService().updateInvoice(id, invoice)
    );
  }

  updatePaymentStatus(id: number, paymentStatus: string): Observable<Invoice> {
    return this.mockAdapter.callApi(
      this.http.patch<Invoice>(`${this.baseUrl}${this.endpoint}/${id}/payment-status`, { paymentStatus }),
      () => this.mockAdapter.getMockDataService().updatePaymentStatus(id, paymentStatus)
    );
  }

  deleteInvoice(id: number): Observable<void> {
    return this.mockAdapter.callApi(
      this.http.delete<void>(`${this.baseUrl}${this.endpoint}/${id}`),
      () => this.mockAdapter.getMockDataService().deleteInvoice(id)
    );
  }

  downloadInvoicePdf(id: number): Observable<Blob> {
    return this.mockAdapter.callApi(
      this.http.get(`${this.baseUrl}${this.endpoint}/${id}/pdf`, { responseType: 'blob' }),
      () => this.mockAdapter.getMockDataService().downloadInvoicePdf(id)
    );
  }

  getUnpaidInvoices(request: PageRequest): Observable<PageResponse<Invoice>> {
    const customRequest = { ...request, filters: { ...request.filters, paymentStatus: 'Unpaid' } };
    return this.getList<Invoice>(this.endpoint, customRequest);
  }
}
