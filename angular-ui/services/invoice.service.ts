import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../core/services/api.service';
import { ApiResponse, PagedResult } from '../models/api-response.model';
import { Invoice, InvoiceRequest } from '../models/invoice.model';

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {
  private endpoint = 'invoices';

  constructor(private apiService: ApiService) {}

  getInvoices(params?: any): Observable<ApiResponse<PagedResult<Invoice>>> {
    return this.apiService.get<PagedResult<Invoice>>(this.endpoint, params);
  }

  getInvoice(id: number): Observable<ApiResponse<Invoice>> {
    return this.apiService.get<Invoice>(`${this.endpoint}/${id}`);
  }

  createInvoice(invoice: InvoiceRequest): Observable<ApiResponse<Invoice>> {
    return this.apiService.post<Invoice>(this.endpoint, invoice);
  }

  updateInvoice(id: number, invoice: InvoiceRequest): Observable<ApiResponse<Invoice>> {
    return this.apiService.put<Invoice>(`${this.endpoint}/${id}`, invoice);
  }

  deleteInvoice(id: number): Observable<ApiResponse<void>> {
    return this.apiService.delete<void>(`${this.endpoint}/${id}`);
  }

  generatePdf(id: number): Observable<Blob> {
    // Implementation for PDF generation
    return this.apiService.get<any>(`${this.endpoint}/${id}/pdf`);
  }

  sendInvoice(id: number, email: string): Observable<ApiResponse<void>> {
    return this.apiService.post<void>(`${this.endpoint}/${id}/send`, { email });
  }

  recordPayment(id: number, amount: number, paymentDate: Date): Observable<ApiResponse<void>> {
    return this.apiService.post<void>(`${this.endpoint}/${id}/payment`, { amount, paymentDate });
  }
}
