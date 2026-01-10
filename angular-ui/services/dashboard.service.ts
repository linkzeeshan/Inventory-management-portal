import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../core/services/api.service';
import { ApiResponse, DashboardStats, ChartData } from '../models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private endpoint = 'dashboard';

  constructor(private apiService: ApiService) {}

  getStats(): Observable<ApiResponse<DashboardStats>> {
    return this.apiService.get<DashboardStats>(`${this.endpoint}/stats`);
  }

  getBookingTrends(period: 'week' | 'month' | 'year'): Observable<ApiResponse<ChartData>> {
    return this.apiService.get<ChartData>(`${this.endpoint}/booking-trends`, { period });
  }

  getStockMovementChart(period: 'week' | 'month' | 'year'): Observable<ApiResponse<ChartData>> {
    return this.apiService.get<ChartData>(`${this.endpoint}/stock-movements`, { period });
  }

  getRevenueChart(period: 'week' | 'month' | 'year'): Observable<ApiResponse<ChartData>> {
    return this.apiService.get<ChartData>(`${this.endpoint}/revenue`, { period });
  }

  getStatusDistribution(): Observable<ApiResponse<ChartData>> {
    return this.apiService.get<ChartData>(`${this.endpoint}/status-distribution`);
  }

  getRecentActivities(limit: number = 10): Observable<ApiResponse<any[]>> {
    return this.apiService.get<any[]>(`${this.endpoint}/recent-activities`, { limit });
  }
}
