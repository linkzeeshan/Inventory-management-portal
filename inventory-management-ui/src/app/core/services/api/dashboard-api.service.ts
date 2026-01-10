import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { MockApiAdapterService } from './mock-api-adapter.service';

export interface DashboardKpis {
  bookingsThisMonth: number;
  bookingsByStatus: {
    ttPayable: number;
    ttPaid: number;
    gateOutCleared: number;
    stockEntry: number;
  };
  stockInHand: number;
  dosExpiringSoon: number;
  unpaidInvoices: number;
  unpaidAmount: number;
}

export interface NeedsAttentionItem {
  type: 'booking' | 'stock' | 'deliveryOrder' | 'invoice';
  id: number;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  date: Date;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardApiService extends BaseApiService {
  protected endpoint = '/dashboard';

  constructor(
    protected override http: HttpClient,
    private mockAdapter: MockApiAdapterService
  ) {
    super(http);
  }

  getDashboardKPIs(): Observable<DashboardKpis> {
    return this.mockAdapter.callApi(
      this.http.get<DashboardKpis>(`${this.baseUrl}${this.endpoint}/kpis`),
      () => this.mockAdapter.getMockDataService().getDashboardKPIs()
    );
  }

  getNeedsAttention(): Observable<NeedsAttentionItem[]> {
    return this.mockAdapter.callApi(
      this.http.get<NeedsAttentionItem[]>(`${this.baseUrl}${this.endpoint}/needs-attention`),
      () => this.mockAdapter.getMockDataService().getNeedsAttention()
    );
  }

  getRecentActivity(limit: number = 10): Observable<any[]> {
    return this.get<any[]>(`${this.endpoint}/recent-activity?limit=${limit}`);
  }
}
