import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../core/services/api.service';
import { ApiResponse, PagedResult } from '../models/api-response.model';
import { Booking, BookingRequest, BookingStatusChangeRequest } from '../models/booking.model';
import { AuditLog } from '../models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private endpoint = 'bookings';

  constructor(private apiService: ApiService) {}

  getBookings(params?: any): Observable<ApiResponse<PagedResult<Booking>>> {
    return this.apiService.get<PagedResult<Booking>>(this.endpoint, params);
  }

  getBooking(id: number): Observable<ApiResponse<Booking>> {
    return this.apiService.get<Booking>(`${this.endpoint}/${id}`);
  }

  createBooking(booking: BookingRequest): Observable<ApiResponse<Booking>> {
    return this.apiService.post<Booking>(this.endpoint, booking);
  }

  updateBooking(id: number, booking: BookingRequest): Observable<ApiResponse<Booking>> {
    return this.apiService.put<Booking>(`${this.endpoint}/${id}`, booking);
  }

  deleteBooking(id: number): Observable<ApiResponse<void>> {
    return this.apiService.delete<void>(`${this.endpoint}/${id}`);
  }

  changeStatus(id: number, request: BookingStatusChangeRequest): Observable<ApiResponse<void>> {
    return this.apiService.post<void>(`${this.endpoint}/${id}/change-status`, request);
  }

  getAuditLogs(id: number): Observable<ApiResponse<AuditLog[]>> {
    return this.apiService.get<AuditLog[]>(`${this.endpoint}/${id}/audit-logs`);
  }

  exportToExcel(params?: any): Observable<Blob> {
    // Implementation for Excel export
    return this.apiService.get<any>(`${this.endpoint}/export`, params);
  }
}
