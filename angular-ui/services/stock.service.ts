import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../core/services/api.service';
import { ApiResponse, PagedResult } from '../models/api-response.model';
import { StockLot, StockLotRequest, StockMovement } from '../models/stock-lot.model';

@Injectable({
  providedIn: 'root'
})
export class StockService {
  private endpoint = 'stocklots';

  constructor(private apiService: ApiService) {}

  getStockLots(params?: any): Observable<ApiResponse<PagedResult<StockLot>>> {
    return this.apiService.get<PagedResult<StockLot>>(this.endpoint, params);
  }

  getStockLot(id: number): Observable<ApiResponse<StockLot>> {
    return this.apiService.get<StockLot>(`${this.endpoint}/${id}`);
  }

  createStockLot(stockLot: StockLotRequest): Observable<ApiResponse<StockLot>> {
    return this.apiService.post<StockLot>(this.endpoint, stockLot);
  }

  updateStockLot(id: number, stockLot: StockLotRequest): Observable<ApiResponse<StockLot>> {
    return this.apiService.put<StockLot>(`${this.endpoint}/${id}`, stockLot);
  }

  deleteStockLot(id: number): Observable<ApiResponse<void>> {
    return this.apiService.delete<void>(`${this.endpoint}/${id}`);
  }

  getStockMovements(id: number): Observable<ApiResponse<StockMovement[]>> {
    return this.apiService.get<StockMovement[]>(`${this.endpoint}/${id}/movements`);
  }

  getInHandQuantity(id: number): Observable<ApiResponse<number>> {
    return this.apiService.get<number>(`${this.endpoint}/${id}/in-hand`);
  }

  getLowStockAlerts(): Observable<ApiResponse<StockLot[]>> {
    return this.apiService.get<StockLot[]>(`${this.endpoint}/low-stock`);
  }
}
