import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { PageRequest, PageResponse } from '../../../shared/models/table.model';

@Injectable({
  providedIn: 'root'
})
export class BaseApiService {
  protected baseUrl = environment.apiBaseUrl;

  constructor(protected http: HttpClient) {}

  protected buildParams(request: PageRequest): HttpParams {
    let params = new HttpParams()
      .set('page', request.page.toString())
      .set('pageSize', request.pageSize.toString());

    if (request.sortField) {
      params = params.set('sortField', request.sortField);
      params = params.set('sortOrder', request.sortOrder || 'asc');
    }

    if (request.search) {
      params = params.set('search', request.search);
    }

    if (request.filters) {
      Object.keys(request.filters).forEach(key => {
        if (request.filters![key] !== null && request.filters![key] !== undefined) {
          params = params.set(key, request.filters![key].toString());
        }
      });
    }

    return params;
  }

  protected get<T>(url: string, params?: HttpParams): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}${url}`, { params });
  }

  protected post<T>(url: string, body: any): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}${url}`, body);
  }

  protected put<T>(url: string, body: any): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}${url}`, body);
  }

  protected delete<T>(url: string): Observable<T> {
    return this.http.delete<T>(`${this.baseUrl}${url}`);
  }

  protected getList<T>(url: string, request: PageRequest): Observable<PageResponse<T>> {
    const params = this.buildParams(request);
    return this.http.get<PageResponse<T>>(`${this.baseUrl}${url}`, { params });
  }
}
