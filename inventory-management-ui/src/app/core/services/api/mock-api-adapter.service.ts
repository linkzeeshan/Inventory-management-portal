import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MockDataService } from '../mock-data.service';

/**
 * Adapter service to use mock data instead of real HTTP calls
 * Set USE_MOCK_DATA = true to enable mock mode
 */
@Injectable({
  providedIn: 'root'
})
export class MockApiAdapterService {
  // Toggle this to switch between mock and real API
  public static readonly USE_MOCK_DATA = true;

  constructor(private mockData: MockDataService) {}

  // Helper method to decide between mock and real API call
  callApi<T>(realApiCall: Observable<T>, mockCall: () => Observable<T>): Observable<T> {
    if (MockApiAdapterService.USE_MOCK_DATA) {
      return mockCall();
    }
    return realApiCall;
  }

  getMockDataService(): MockDataService {
    return this.mockData;
  }
}
