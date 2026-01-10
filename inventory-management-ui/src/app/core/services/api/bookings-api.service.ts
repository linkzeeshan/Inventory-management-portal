import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { 
  Booking, 
  BookingListResponse, 
  CreateBookingRequest, 
  UpdateBookingRequest,
  BookingFilters,
  ChangeBookingStatusRequest,
  BookingActivity,
  BookingAttachment,
  BookingSavedView
} from '../../../shared/models/booking.model';

export interface BookingPageRequest {
  page?: number;
  pageSize?: number;
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: BookingFilters;
}

@Injectable({
  providedIn: 'root'
})
export class BookingsApiService extends BaseApiService {
  protected endpoint = '/bookings';

  constructor(protected override http: HttpClient) {
    super(http);
  }

  /**
   * Get paginated list of bookings with filters
   */
  getBookings(request: BookingPageRequest): Observable<BookingListResponse> {
    let params = new HttpParams();
    
    if (request.page) params = params.set('page', request.page.toString());
    if (request.pageSize) params = params.set('pageSize', request.pageSize.toString());
    if (request.sortField) params = params.set('sortField', request.sortField);
    if (request.sortOrder) params = params.set('sortOrder', request.sortOrder);
    
    // Add filters
    if (request.filters) {
      if (request.filters.status && request.filters.status.length > 0) {
        params = params.set('status', request.filters.status.join(','));
      }
      if (request.filters.bookingDateFrom) {
        params = params.set('bookingDateFrom', request.filters.bookingDateFrom.toISOString());
      }
      if (request.filters.bookingDateTo) {
        params = params.set('bookingDateTo', request.filters.bookingDateTo.toISOString());
      }
      if (request.filters.arrivalDateFrom) {
        params = params.set('arrivalDateFrom', request.filters.arrivalDateFrom.toISOString());
      }
      if (request.filters.arrivalDateTo) {
        params = params.set('arrivalDateTo', request.filters.arrivalDateTo.toISOString());
      }
      if (request.filters.companyId) {
        params = params.set('companyId', request.filters.companyId);
      }
      if (request.filters.partyId) {
        params = params.set('partyId', request.filters.partyId);
      }
      if (request.filters.countryId) {
        params = params.set('countryId', request.filters.countryId);
      }
      if (request.filters.shippingLine) {
        params = params.set('shippingLine', request.filters.shippingLine);
      }
      if (request.filters.agentId) {
        params = params.set('agentId', request.filters.agentId);
      }
      if (request.filters.bankId) {
        params = params.set('bankId', request.filters.bankId);
      }
      if (request.filters.search) {
        params = params.set('search', request.filters.search);
      }
    }
    
    return this.http.get<BookingListResponse>(`${this.baseUrl}${this.endpoint}`, { params });
  }

  /**
   * Get single booking by ID
   */
  getBookingById(id: string): Observable<Booking> {
    return this.http.get<Booking>(`${this.baseUrl}${this.endpoint}/${id}`);
  }

  /**
   * Create new booking
   */
  createBooking(booking: CreateBookingRequest): Observable<Booking> {
    return this.http.post<Booking>(`${this.baseUrl}${this.endpoint}`, booking);
  }

  /**
   * Update existing booking
   */
  updateBooking(id: string, booking: UpdateBookingRequest): Observable<Booking> {
    return this.http.put<Booking>(`${this.baseUrl}${this.endpoint}/${id}`, booking);
  }

  /**
   * Delete booking (soft delete)
   */
  deleteBooking(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${this.endpoint}/${id}`);
  }

  /**
   * Change booking status
   */
  changeStatus(request: ChangeBookingStatusRequest): Observable<Booking> {
    return this.http.patch<Booking>(
      `${this.baseUrl}${this.endpoint}/${request.id}/status`, 
      { status: request.newStatus, notes: request.notes }
    );
  }

  /**
   * Get booking activities/audit log
   */
  getBookingActivities(bookingId: string): Observable<BookingActivity[]> {
    return this.http.get<BookingActivity[]>(`${this.baseUrl}${this.endpoint}/${bookingId}/activities`);
  }

  /**
   * Get booking attachments
   */
  getBookingAttachments(bookingId: string): Observable<BookingAttachment[]> {
    return this.http.get<BookingAttachment[]>(`${this.baseUrl}${this.endpoint}/${bookingId}/attachments`);
  }

  /**
   * Upload attachment
   */
  uploadAttachment(bookingId: string, file: File, category: string): Observable<BookingAttachment> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('category', category);
    
    return this.http.post<BookingAttachment>(
      `${this.baseUrl}${this.endpoint}/${bookingId}/attachments`, 
      formData
    );
  }

  /**
   * Delete attachment
   */
  deleteAttachment(bookingId: string, attachmentId: string): Observable<void> {
    return this.http.delete<void>(
      `${this.baseUrl}${this.endpoint}/${bookingId}/attachments/${attachmentId}`
    );
  }

  /**
   * Duplicate booking
   */
  duplicateBooking(id: string): Observable<Booking> {
    return this.http.post<Booking>(`${this.baseUrl}${this.endpoint}/${id}/duplicate`, {});
  }

  /**
   * Export bookings to Excel
   */
  exportBookings(filters?: BookingFilters): Observable<Blob> {
    let params = new HttpParams();
    
    if (filters) {
      if (filters.status && filters.status.length > 0) {
        params = params.set('status', filters.status.join(','));
      }
      if (filters.search) {
        params = params.set('search', filters.search);
      }
    }
    
    return this.http.get(`${this.baseUrl}${this.endpoint}/export`, {
      params,
      responseType: 'blob'
    });
  }

  /**
   * Get saved views for current user
   */
  getSavedViews(): Observable<BookingSavedView[]> {
    return this.http.get<BookingSavedView[]>(`${this.baseUrl}${this.endpoint}/saved-views`);
  }

  /**
   * Save view configuration
   */
  saveView(view: Partial<BookingSavedView>): Observable<BookingSavedView> {
    return this.http.post<BookingSavedView>(`${this.baseUrl}${this.endpoint}/saved-views`, view);
  }

  /**
   * Update saved view
   */
  updateView(id: string, view: Partial<BookingSavedView>): Observable<BookingSavedView> {
    return this.http.put<BookingSavedView>(`${this.baseUrl}${this.endpoint}/saved-views/${id}`, view);
  }

  /**
   * Delete saved view
   */
  deleteView(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${this.endpoint}/saved-views/${id}`);
  }
}
