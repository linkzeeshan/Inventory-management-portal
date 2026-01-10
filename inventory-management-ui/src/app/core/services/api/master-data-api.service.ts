import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { PageRequest, PageResponse } from '../../../shared/models/table.model';
import { MockApiAdapterService } from './mock-api-adapter.service';

export interface Company {
  id: number;
  name: string;
  code: string;
  isActive: boolean;
}

export interface Party {
  id: number;
  name: string;
  code: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  isActive: boolean;
}

export interface Item {
  id: number;
  name: string;
  code: string;
  description?: string;
  unit: string;
  isActive: boolean;
}

export interface Godown {
  id: number;
  name: string;
  code: string;
  location?: string;
  isActive: boolean;
}

export interface Broker {
  id: number;
  name: string;
  code: string;
  phone?: string;
  isActive: boolean;
}

export interface Bank {
  id: number;
  name: string;
  code: string;
  branch?: string;
  accountNumber?: string;
  isActive: boolean;
}

export interface ShippingLine {
  id: number;
  name: string;
  code: string;
  isActive: boolean;
}

export interface PackingType {
  id: number;
  name: string;
  code: string;
  isActive: boolean;
}

export interface Country {
  id: number;
  name: string;
  code: string;
  isActive: boolean;
}

export interface User {
  id: number;
  username: string;
  email: string;
  fullName: string;
  role: string;
  department?: string;
  isActive: boolean;
}

export interface CreateUserDto {
  username: string;
  email: string;
  password: string;
  fullName: string;
  role: string;
  department?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MasterDataApiService extends BaseApiService {
  constructor(
    protected override http: HttpClient,
    private mockAdapter: MockApiAdapterService
  ) {
    super(http);
  }

  // Companies
  getCompanies(pageRequest?: PageRequest): Observable<PageResponse<Company>> {
    const params = pageRequest ? this.buildParams(pageRequest) : undefined;
    return this.mockAdapter.callApi(
      this.http.get<PageResponse<Company>>(`${this.baseUrl}/companies`, { params }),
      () => this.mockAdapter.getMockDataService().getCompanies(pageRequest?.page, pageRequest?.pageSize)
    );
  }

  createCompany(company: Partial<Company>): Observable<Company> {
    return this.mockAdapter.callApi(
      this.http.post<Company>(`${this.baseUrl}/companies`, company),
      () => this.mockAdapter.getMockDataService().createCompany(company)
    );
  }

  updateCompany(id: number, company: Partial<Company>): Observable<Company> {
    return this.mockAdapter.callApi(
      this.http.put<Company>(`${this.baseUrl}/companies/${id}`, company),
      () => this.mockAdapter.getMockDataService().updateCompany(id, company)
    );
  }

  deleteCompany(id: number): Observable<void> {
    return this.mockAdapter.callApi(
      this.http.delete<void>(`${this.baseUrl}/companies/${id}`),
      () => this.mockAdapter.getMockDataService().deleteCompany(id)
    );
  }

  // Parties
  getParties(pageRequest?: PageRequest): Observable<PageResponse<Party>> {
    const params = pageRequest ? this.buildParams(pageRequest) : undefined;
    return this.mockAdapter.callApi(
      this.http.get<PageResponse<Party>>(`${this.baseUrl}/parties`, { params }),
      () => this.mockAdapter.getMockDataService().getParties(pageRequest?.page, pageRequest?.pageSize)
    );
  }

  createParty(party: Partial<Party>): Observable<Party> {
    return this.mockAdapter.callApi(
      this.http.post<Party>(`${this.baseUrl}/parties`, party),
      () => this.mockAdapter.getMockDataService().createParty(party)
    );
  }

  updateParty(id: number, party: Partial<Party>): Observable<Party> {
    return this.mockAdapter.callApi(
      this.http.put<Party>(`${this.baseUrl}/parties/${id}`, party),
      () => this.mockAdapter.getMockDataService().updateParty(id, party)
    );
  }

  deleteParty(id: number): Observable<void> {
    return this.mockAdapter.callApi(
      this.http.delete<void>(`${this.baseUrl}/parties/${id}`),
      () => this.mockAdapter.getMockDataService().deleteParty(id)
    );
  }

  // Items
  getItems(pageRequest?: PageRequest): Observable<PageResponse<Item>> {
    const params = pageRequest ? this.buildParams(pageRequest) : undefined;
    return this.mockAdapter.callApi(
      this.http.get<PageResponse<Item>>(`${this.baseUrl}/items`, { params }),
      () => this.mockAdapter.getMockDataService().getItems(pageRequest?.page, pageRequest?.pageSize)
    );
  }

  createItem(item: Partial<Item>): Observable<Item> {
    return this.mockAdapter.callApi(
      this.http.post<Item>(`${this.baseUrl}/items`, item),
      () => this.mockAdapter.getMockDataService().createItem(item)
    );
  }

  updateItem(id: number, item: Partial<Item>): Observable<Item> {
    return this.mockAdapter.callApi(
      this.http.put<Item>(`${this.baseUrl}/items/${id}`, item),
      () => this.mockAdapter.getMockDataService().updateItem(id, item)
    );
  }

  deleteItem(id: number): Observable<void> {
    return this.mockAdapter.callApi(
      this.http.delete<void>(`${this.baseUrl}/items/${id}`),
      () => this.mockAdapter.getMockDataService().deleteItem(id)
    );
  }

  // Godowns
  getGodowns(pageRequest?: PageRequest): Observable<PageResponse<Godown>> {
    const params = pageRequest ? this.buildParams(pageRequest) : undefined;
    return this.mockAdapter.callApi(
      this.http.get<PageResponse<Godown>>(`${this.baseUrl}/godowns`, { params }),
      () => this.mockAdapter.getMockDataService().getGodowns(pageRequest?.page, pageRequest?.pageSize)
    );
  }

  createGodown(godown: Partial<Godown>): Observable<Godown> {
    return this.mockAdapter.callApi(
      this.http.post<Godown>(`${this.baseUrl}/godowns`, godown),
      () => this.mockAdapter.getMockDataService().createGodown(godown)
    );
  }

  updateGodown(id: number, godown: Partial<Godown>): Observable<Godown> {
    return this.mockAdapter.callApi(
      this.http.put<Godown>(`${this.baseUrl}/godowns/${id}`, godown),
      () => this.mockAdapter.getMockDataService().updateGodown(id, godown)
    );
  }

  deleteGodown(id: number): Observable<void> {
    return this.mockAdapter.callApi(
      this.http.delete<void>(`${this.baseUrl}/godowns/${id}`),
      () => this.mockAdapter.getMockDataService().deleteGodown(id)
    );
  }

  // Users
  getUsers(pageRequest?: PageRequest): Observable<PageResponse<User>> {
    const params = pageRequest ? this.buildParams(pageRequest) : undefined;
    return this.mockAdapter.callApi(
      this.http.get<PageResponse<User>>(`${this.baseUrl}/users`, { params }),
      () => this.mockAdapter.getMockDataService().getUsers(pageRequest?.page, pageRequest?.pageSize)
    );
  }

  createUser(user: Partial<User>): Observable<User> {
    return this.mockAdapter.callApi(
      this.http.post<User>(`${this.baseUrl}/users`, user),
      () => this.mockAdapter.getMockDataService().createUser(user)
    );
  }

  updateUser(id: number, user: Partial<User>): Observable<User> {
    return this.mockAdapter.callApi(
      this.http.put<User>(`${this.baseUrl}/users/${id}`, user),
      () => this.mockAdapter.getMockDataService().updateUser(id, user)
    );
  }

  deleteUser(id: number): Observable<void> {
    return this.mockAdapter.callApi(
      this.http.delete<void>(`${this.baseUrl}/users/${id}`),
      () => this.mockAdapter.getMockDataService().deleteUser(id)
    );
  }

  toggleUserStatus(id: number): Observable<User> {
    return this.put<User>(`/users/${id}/toggle-status`, {});
  }

  // Similar methods for Brokers, Banks, ShippingLines, PackingTypes, Countries
  // (abbreviated for brevity - follow same pattern)
}
