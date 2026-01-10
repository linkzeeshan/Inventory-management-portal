import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../core/services/api.service';
import { ApiResponse, PagedResult } from '../models/api-response.model';
import {
  Company, ShippingLine, Country, Party, Agent, Bank,
  Godown, Item, Broker, PackingType, MasterDataRequest
} from '../models/master-data.models';

@Injectable({
  providedIn: 'root'
})
export class MasterDataService {
  constructor(private apiService: ApiService) {}

  // Generic methods for all master data
  private getList<T>(endpoint: string, params?: any): Observable<ApiResponse<PagedResult<T>>> {
    return this.apiService.get<PagedResult<T>>(endpoint, params);
  }

  private getById<T>(endpoint: string, id: number): Observable<ApiResponse<T>> {
    return this.apiService.get<T>(`${endpoint}/${id}`);
  }

  private create<T>(endpoint: string, data: any): Observable<ApiResponse<T>> {
    return this.apiService.post<T>(endpoint, data);
  }

  private update<T>(endpoint: string, id: number, data: any): Observable<ApiResponse<T>> {
    return this.apiService.put<T>(`${endpoint}/${id}`, data);
  }

  private delete(endpoint: string, id: number): Observable<ApiResponse<void>> {
    return this.apiService.delete<void>(`${endpoint}/${id}`);
  }

  // Companies
  getCompanies(params?: any): Observable<ApiResponse<PagedResult<Company>>> {
    return this.getList<Company>('companies', params);
  }
  getCompany(id: number): Observable<ApiResponse<Company>> {
    return this.getById<Company>('companies', id);
  }
  createCompany(data: MasterDataRequest): Observable<ApiResponse<Company>> {
    return this.create<Company>('companies', data);
  }
  updateCompany(id: number, data: MasterDataRequest): Observable<ApiResponse<Company>> {
    return this.update<Company>('companies', id, data);
  }
  deleteCompany(id: number): Observable<ApiResponse<void>> {
    return this.delete('companies', id);
  }

  // Shipping Lines
  getShippingLines(params?: any): Observable<ApiResponse<PagedResult<ShippingLine>>> {
    return this.getList<ShippingLine>('shippinglines', params);
  }
  getShippingLine(id: number): Observable<ApiResponse<ShippingLine>> {
    return this.getById<ShippingLine>('shippinglines', id);
  }
  createShippingLine(data: MasterDataRequest): Observable<ApiResponse<ShippingLine>> {
    return this.create<ShippingLine>('shippinglines', data);
  }
  updateShippingLine(id: number, data: MasterDataRequest): Observable<ApiResponse<ShippingLine>> {
    return this.update<ShippingLine>('shippinglines', id, data);
  }
  deleteShippingLine(id: number): Observable<ApiResponse<void>> {
    return this.delete('shippinglines', id);
  }

  // Countries
  getCountries(params?: any): Observable<ApiResponse<PagedResult<Country>>> {
    return this.getList<Country>('countries', params);
  }
  getCountry(id: number): Observable<ApiResponse<Country>> {
    return this.getById<Country>('countries', id);
  }
  createCountry(data: MasterDataRequest): Observable<ApiResponse<Country>> {
    return this.create<Country>('countries', data);
  }
  updateCountry(id: number, data: MasterDataRequest): Observable<ApiResponse<Country>> {
    return this.update<Country>('countries', id, data);
  }
  deleteCountry(id: number): Observable<ApiResponse<void>> {
    return this.delete('countries', id);
  }

  // Parties
  getParties(params?: any): Observable<ApiResponse<PagedResult<Party>>> {
    return this.getList<Party>('parties', params);
  }
  getParty(id: number): Observable<ApiResponse<Party>> {
    return this.getById<Party>('parties', id);
  }
  createParty(data: MasterDataRequest): Observable<ApiResponse<Party>> {
    return this.create<Party>('parties', data);
  }
  updateParty(id: number, data: MasterDataRequest): Observable<ApiResponse<Party>> {
    return this.update<Party>('parties', id, data);
  }
  deleteParty(id: number): Observable<ApiResponse<void>> {
    return this.delete('parties', id);
  }

  // Agents
  getAgents(params?: any): Observable<ApiResponse<PagedResult<Agent>>> {
    return this.getList<Agent>('agents', params);
  }
  getAgent(id: number): Observable<ApiResponse<Agent>> {
    return this.getById<Agent>('agents', id);
  }
  createAgent(data: MasterDataRequest): Observable<ApiResponse<Agent>> {
    return this.create<Agent>('agents', data);
  }
  updateAgent(id: number, data: MasterDataRequest): Observable<ApiResponse<Agent>> {
    return this.update<Agent>('agents', id, data);
  }
  deleteAgent(id: number): Observable<ApiResponse<void>> {
    return this.delete('agents', id);
  }

  // Banks
  getBanks(params?: any): Observable<ApiResponse<PagedResult<Bank>>> {
    return this.getList<Bank>('banks', params);
  }
  getBank(id: number): Observable<ApiResponse<Bank>> {
    return this.getById<Bank>('banks', id);
  }
  createBank(data: MasterDataRequest): Observable<ApiResponse<Bank>> {
    return this.create<Bank>('banks', data);
  }
  updateBank(id: number, data: MasterDataRequest): Observable<ApiResponse<Bank>> {
    return this.update<Bank>('banks', id, data);
  }
  deleteBank(id: number): Observable<ApiResponse<void>> {
    return this.delete('banks', id);
  }

  // Godowns
  getGodowns(params?: any): Observable<ApiResponse<PagedResult<Godown>>> {
    return this.getList<Godown>('godowns', params);
  }
  getGodown(id: number): Observable<ApiResponse<Godown>> {
    return this.getById<Godown>('godowns', id);
  }
  createGodown(data: MasterDataRequest): Observable<ApiResponse<Godown>> {
    return this.create<Godown>('godowns', data);
  }
  updateGodown(id: number, data: MasterDataRequest): Observable<ApiResponse<Godown>> {
    return this.update<Godown>('godowns', id, data);
  }
  deleteGodown(id: number): Observable<ApiResponse<void>> {
    return this.delete('godowns', id);
  }

  // Items
  getItems(params?: any): Observable<ApiResponse<PagedResult<Item>>> {
    return this.getList<Item>('items', params);
  }
  getItem(id: number): Observable<ApiResponse<Item>> {
    return this.getById<Item>('items', id);
  }
  createItem(data: MasterDataRequest): Observable<ApiResponse<Item>> {
    return this.create<Item>('items', data);
  }
  updateItem(id: number, data: MasterDataRequest): Observable<ApiResponse<Item>> {
    return this.update<Item>('items', id, data);
  }
  deleteItem(id: number): Observable<ApiResponse<void>> {
    return this.delete('items', id);
  }

  // Brokers
  getBrokers(params?: any): Observable<ApiResponse<PagedResult<Broker>>> {
    return this.getList<Broker>('brokers', params);
  }
  getBroker(id: number): Observable<ApiResponse<Broker>> {
    return this.getById<Broker>('brokers', id);
  }
  createBroker(data: MasterDataRequest): Observable<ApiResponse<Broker>> {
    return this.create<Broker>('brokers', data);
  }
  updateBroker(id: number, data: MasterDataRequest): Observable<ApiResponse<Broker>> {
    return this.update<Broker>('brokers', id, data);
  }
  deleteBroker(id: number): Observable<ApiResponse<void>> {
    return this.delete('brokers', id);
  }

  // Packing Types
  getPackingTypes(params?: any): Observable<ApiResponse<PagedResult<PackingType>>> {
    return this.getList<PackingType>('packingtypes', params);
  }
  getPackingType(id: number): Observable<ApiResponse<PackingType>> {
    return this.getById<PackingType>('packingtypes', id);
  }
  createPackingType(data: MasterDataRequest): Observable<ApiResponse<PackingType>> {
    return this.create<PackingType>('packingtypes', data);
  }
  updatePackingType(id: number, data: MasterDataRequest): Observable<ApiResponse<PackingType>> {
    return this.update<PackingType>('packingtypes', id, data);
  }
  deletePackingType(id: number): Observable<ApiResponse<void>> {
    return this.delete('packingtypes', id);
  }
}
