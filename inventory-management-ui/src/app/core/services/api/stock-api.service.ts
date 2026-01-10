import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { PageRequest, PageResponse } from '../../../shared/models/table.model';
import { MockApiAdapterService } from './mock-api-adapter.service';
import { StockLot, StockMovement, StockActivity, StockFilters } from '../../../shared/models/stock.model';

export { StockLot, StockMovement, StockActivity, StockFilters };

export interface CreateStockLotDto {
  lotNo: string;
  entryDate: Date;
  godownId: string;
  itemId: string;
  itemDescription?: string;
  initialBalance: number;
  initialWeight?: number;
  packing: 'CTN' | 'Bag';
  packingType?: string;
  rate: number;
  rateCount?: number;
  ratePerKg?: number;
  comments?: string;
}

export interface UpdateStockLotDto extends Partial<CreateStockLotDto> {
  id: string;
}

export interface StockAdjustmentDto {
  lotId: string;
  quantityChange: number;
  remarks: string;
}

@Injectable({
  providedIn: 'root'
})
export class StockApiService extends BaseApiService {
  protected endpoint = '/stock/lots';

  constructor(
    protected override http: HttpClient,
    private mockAdapter: MockApiAdapterService
  ) {
    super(http);
  }

  getStockLots(pageRequest?: PageRequest): Observable<PageResponse<StockLot>> {
    const params = pageRequest ? this.buildParams(pageRequest) : undefined;
    return this.http.get<PageResponse<StockLot>>(`${this.baseUrl}${this.endpoint}`, { params });
  }

  getStockLotById(id: string): Observable<StockLot> {
    return this.http.get<StockLot>(`${this.baseUrl}${this.endpoint}/${id}`);
  }

  createStockLot(dto: CreateStockLotDto): Observable<StockLot> {
    return this.post<StockLot>(this.endpoint, dto);
  }

  updateStockLot(dto: UpdateStockLotDto): Observable<StockLot> {
    return this.put<StockLot>(`${this.endpoint}/${dto.id}`, dto);
  }

  deleteStockLot(id: string): Observable<void> {
    return this.delete<void>(`${this.endpoint}/${id}`);
  }

  getStockMovements(lotId: string): Observable<StockMovement[]> {
    return this.http.get<StockMovement[]>(`${this.baseUrl}${this.endpoint}/${lotId}/movements`);
  }

  getStockActivities(lotId: string): Observable<StockActivity[]> {
    return this.http.get<StockActivity[]>(`${this.baseUrl}${this.endpoint}/${lotId}/activities`);
  }

  adjustStock(dto: StockAdjustmentDto): Observable<StockMovement> {
    return this.post<StockMovement>(`${this.endpoint}/${dto.lotId}/adjust`, dto);
  }

  getInHandStock(request: PageRequest): Observable<PageResponse<StockLot>> {
    const customRequest = { ...request, filters: { ...request.filters, inHandOnly: true } };
    return this.getStockLots(customRequest);
  }

  getLowStock(request: PageRequest): Observable<PageResponse<StockLot>> {
    const customRequest = { ...request, filters: { ...request.filters, lowStockOnly: true } };
    return this.getStockLots(customRequest);
  }

  getStockByGodown(godownId: string, request: PageRequest): Observable<PageResponse<StockLot>> {
    const customRequest = { ...request, filters: { ...request.filters, godownId } };
    return this.getStockLots(customRequest);
  }

  exportStockLots(filters?: StockFilters): Observable<Blob> {
    const params = filters ? this.buildParams({ filters } as any) : undefined;
    return this.http.get(`${this.baseUrl}${this.endpoint}/export`, {
      params,
      responseType: 'blob'
    });
  }
}
