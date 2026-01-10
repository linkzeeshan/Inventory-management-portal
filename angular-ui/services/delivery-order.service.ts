import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../core/services/api.service';
import { ApiResponse, PagedResult } from '../models/api-response.model';
import { DeliveryOrder, DeliveryOrderRequest, CancelDeliveryOrderRequest, AvailableStock } from '../models/delivery-order.model';

@Injectable({
  providedIn: 'root'
})
export class DeliveryOrderService {
  private endpoint = 'deliveryorders';

  constructor(private apiService: ApiService) {}

  getDeliveryOrders(params?: any): Observable<ApiResponse<PagedResult<DeliveryOrder>>> {
    return this.apiService.get<PagedResult<DeliveryOrder>>(this.endpoint, params);
  }

  getDeliveryOrder(id: number): Observable<ApiResponse<DeliveryOrder>> {
    return this.apiService.get<DeliveryOrder>(`${this.endpoint}/${id}`);
  }

  createDeliveryOrder(deliveryOrder: DeliveryOrderRequest): Observable<ApiResponse<DeliveryOrder>> {
    return this.apiService.post<DeliveryOrder>(this.endpoint, deliveryOrder);
  }

  updateDeliveryOrder(id: number, deliveryOrder: DeliveryOrderRequest): Observable<ApiResponse<DeliveryOrder>> {
    return this.apiService.put<DeliveryOrder>(`${this.endpoint}/${id}`, deliveryOrder);
  }

  deleteDeliveryOrder(id: number): Observable<ApiResponse<void>> {
    return this.apiService.delete<void>(`${this.endpoint}/${id}`);
  }

  cancelDeliveryOrder(id: number, request: CancelDeliveryOrderRequest): Observable<ApiResponse<void>> {
    return this.apiService.post<void>(`${this.endpoint}/${id}/cancel`, request);
  }

  getAvailableStock(stockLotId: number): Observable<ApiResponse<AvailableStock>> {
    return this.apiService.get<AvailableStock>(`${this.endpoint}/available-stock/${stockLotId}`);
  }

  printDeliveryOrder(id: number): Observable<Blob> {
    // Implementation for PDF print
    return this.apiService.get<any>(`${this.endpoint}/${id}/print`);
  }
}
