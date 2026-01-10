import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { PageRequest, PageResponse } from '../../../shared/models/table.model';
import { 
  DeliveryOrder, 
  CreateDODto, 
  UpdateDODto, 
  CancelDODto, 
  DOActivity,
  DOFilters,
  LotAvailability
} from '../../../shared/models/delivery-order.model';

export { DeliveryOrder, CreateDODto, UpdateDODto, CancelDODto, DOActivity, DOFilters, LotAvailability };

@Injectable({
  providedIn: 'root'
})
export class DeliveryOrdersApiService extends BaseApiService {
  protected endpoint = '/delivery-orders';

  constructor(
    protected override http: HttpClient
  ) {
    super(http);
  }

  getDeliveryOrders(pageRequest?: PageRequest): Observable<PageResponse<DeliveryOrder>> {
    const params = pageRequest ? this.buildParams(pageRequest) : undefined;
    return this.http.get<PageResponse<DeliveryOrder>>(`${this.baseUrl}${this.endpoint}`, { params });
  }

  getDeliveryOrderById(id: string): Observable<DeliveryOrder> {
    return this.http.get<DeliveryOrder>(`${this.baseUrl}${this.endpoint}/${id}`);
  }

  createDeliveryOrder(dto: CreateDODto): Observable<DeliveryOrder> {
    return this.post<DeliveryOrder>(this.endpoint, dto);
  }

  updateDeliveryOrder(dto: UpdateDODto): Observable<DeliveryOrder> {
    return this.put<DeliveryOrder>(`${this.endpoint}/${dto.id}`, dto);
  }

  cancelDeliveryOrder(dto: CancelDODto): Observable<DeliveryOrder> {
    return this.post<DeliveryOrder>(`${this.endpoint}/${dto.id}/cancel`, dto);
  }

  deleteDeliveryOrder(id: string): Observable<void> {
    return this.delete<void>(`${this.endpoint}/${id}`);
  }

  getActiveDOs(request: PageRequest): Observable<PageResponse<DeliveryOrder>> {
    const customRequest = { ...request, filters: { ...request.filters, active: true } };
    return this.getDeliveryOrders(customRequest);
  }

  getExpiringSoon(request: PageRequest): Observable<PageResponse<DeliveryOrder>> {
    const customRequest = { ...request, filters: { ...request.filters, expiringSoon: true } };
    return this.getDeliveryOrders(customRequest);
  }

  getExpiredDOs(request: PageRequest): Observable<PageResponse<DeliveryOrder>> {
    const customRequest = { ...request, filters: { ...request.filters, expired: true } };
    return this.getDeliveryOrders(customRequest);
  }

  getByStockLot(lotId: string, request: PageRequest): Observable<PageResponse<DeliveryOrder>> {
    const customRequest = { ...request, filters: { ...request.filters, lotId } };
    return this.getDeliveryOrders(customRequest);
  }

  getByBuyer(buyerId: string, request: PageRequest): Observable<PageResponse<DeliveryOrder>> {
    const customRequest = { ...request, filters: { ...request.filters, buyerId } };
    return this.getDeliveryOrders(customRequest);
  }

  getDOActivities(doId: string): Observable<DOActivity[]> {
    return this.http.get<DOActivity[]>(`${this.baseUrl}${this.endpoint}/${doId}/activities`);
  }

  checkLotAvailability(lotId: string): Observable<LotAvailability> {
    return this.http.get<LotAvailability>(`${this.baseUrl}/stock/lots/${lotId}/availability`);
  }

  getLotsByItemAndGodown(itemId: string, godownId: string): Observable<LotAvailability[]> {
    return this.http.get<LotAvailability[]>(`${this.baseUrl}/stock/lots/available`, {
      params: { itemId, godownId }
    });
  }

  validateDOQuantity(lotId: string, quantity: number, excludeDOId?: string): Observable<{ valid: boolean; available: number; message?: string }> {
    return this.http.post<{ valid: boolean; available: number; message?: string }>(
      `${this.baseUrl}${this.endpoint}/validate-quantity`,
      { lotId, quantity, excludeDOId }
    );
  }

  exportDeliveryOrders(filters?: DOFilters): Observable<Blob> {
    const params = filters ? this.buildParams({ filters } as any) : undefined;
    return this.http.get(`${this.baseUrl}${this.endpoint}/export`, {
      params,
      responseType: 'blob'
    });
  }

  printDO(id: string): Observable<Blob> {
    return this.http.get(`${this.baseUrl}${this.endpoint}/${id}/print`, {
      responseType: 'blob'
    });
  }
}
