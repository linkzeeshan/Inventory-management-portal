import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, finalize, map, switchMap } from 'rxjs';
import { Router } from '@angular/router';
import { DeliveryOrdersApiService } from '../../../core/services/api/delivery-orders-api.service';
import { NotificationService } from '../../../core/services/notification.service';
import { 
  DeliveryOrder, 
  CreateDODto, 
  UpdateDODto, 
  CancelDODto,
  DOActivity,
  DOFilters, 
  DOListState,
  DOColumnConfig,
  DOSavedView,
  LotAvailability,
  DEFAULT_DO_COLUMNS,
  DEFAULT_VALIDITY_DAYS,
  EXPIRING_SOON_THRESHOLD,
  calculateDaysUntilExpiry,
  isExpiringSoon,
  isExpired
} from '../../../shared/models/delivery-order.model';

@Injectable({
  providedIn: 'root'
})
export class DeliveryOrdersFacade {
  private stateSubject = new BehaviorSubject<DOListState>({
    orders: [],
    total: 0,
    loading: false,
    selectedOrder: null,
    drawerOpen: false,
    filters: {},
    pageRequest: {
      page: 1,
      pageSize: 10,
      sortField: 'doDate',
      sortOrder: 'desc'
    }
  });

  private columnsSubject = new BehaviorSubject<DOColumnConfig[]>(DEFAULT_DO_COLUMNS);
  private savedViewsSubject = new BehaviorSubject<DOSavedView[]>([]);
  private activitiesSubject = new BehaviorSubject<DOActivity[]>([]);
  private lotAvailabilitySubject = new BehaviorSubject<LotAvailability | null>(null);

  public state$ = this.stateSubject.asObservable();
  public columns$ = this.columnsSubject.asObservable();
  public savedViews$ = this.savedViewsSubject.asObservable();
  public doActivities$ = this.activitiesSubject.asObservable();
  public lotAvailability$ = this.lotAvailabilitySubject.asObservable();

  public orders$ = this.state$.pipe(map(state => state.orders));
  public totalRecords$ = this.state$.pipe(map(state => state.total));
  public loading$ = this.state$.pipe(map(state => state.loading));
  public selectedOrder$ = this.state$.pipe(map(state => state.selectedOrder));
  public drawerOpen$ = this.state$.pipe(map(state => state.drawerOpen));
  public currentFilters$ = this.state$.pipe(map(state => state.filters));

  constructor(
    private doApi: DeliveryOrdersApiService,
    private notificationService: NotificationService,
    private router: Router
  ) {
    this.loadSavedViews();
  }

  private updateState(partial: Partial<DOListState>): void {
    const currentState = this.stateSubject.value;
    this.stateSubject.next({ ...currentState, ...partial });
  }

  loadDeliveryOrders(): void {
    this.updateState({ loading: true });
    const state = this.stateSubject.value;

    const pageRequest = {
      ...state.pageRequest,
      filters: state.filters
    };

    this.doApi.getDeliveryOrders(pageRequest)
      .pipe(finalize(() => this.updateState({ loading: false })))
      .subscribe({
        next: (response) => {
          const orders = response.items.map(order => ({
            ...order,
            daysUntilExpiry: calculateDaysUntilExpiry(order.validityDate),
            isExpired: isExpired(order.validityDate)
          }));
          this.updateState({
            orders,
            total: response.total
          });
        },
        error: () => {
          this.notificationService.error('Failed to load delivery orders');
        }
      });
  }

  onPageChange(event: any): void {
    const pageRequest = {
      ...this.stateSubject.value.pageRequest,
      page: event.page + 1,
      pageSize: event.rows
    };
    this.updateState({ pageRequest });
    this.loadDeliveryOrders();
  }

  onSort(event: any): void {
    const pageRequest = {
      ...this.stateSubject.value.pageRequest,
      sortField: event.sortField,
      sortOrder: (event.sortOrder === 1 ? 'asc' : 'desc') as 'asc' | 'desc'
    };
    this.updateState({ pageRequest });
    this.loadDeliveryOrders();
  }

  onSearch(search: string): void {
    const filters = { ...this.stateSubject.value.filters, search };
    const pageRequest = { ...this.stateSubject.value.pageRequest, page: 1 };
    this.updateState({ filters, pageRequest });
    this.loadDeliveryOrders();
  }

  onFilterChange(filters: DOFilters): void {
    const pageRequest = { ...this.stateSubject.value.pageRequest, page: 1 };
    this.updateState({ filters, pageRequest });
    this.loadDeliveryOrders();
  }

  setQuickFilter(filterType: 'all' | 'expiringSoon' | 'expired' | 'active'): void {
    let filters: DOFilters = {};
    
    switch (filterType) {
      case 'expiringSoon':
        filters = { expiringSoon: true };
        break;
      case 'expired':
        filters = { expired: true };
        break;
      case 'active':
        filters = { active: true };
        break;
      case 'all':
      default:
        filters = {};
        break;
    }

    const pageRequest = { ...this.stateSubject.value.pageRequest, page: 1 };
    this.updateState({ filters, pageRequest });
    this.loadDeliveryOrders();
  }

  selectOrder(order: DeliveryOrder): void {
    this.updateState({ selectedOrder: order, drawerOpen: true });
    this.loadDOActivities(order.id);
  }

  private loadDOActivities(doId: string): void {
    this.doApi.getDOActivities(doId)
      .subscribe({
        next: (activities) => {
          this.activitiesSubject.next(activities);
        },
        error: () => {
          this.notificationService.error('Failed to load DO activities');
        }
      });
  }

  closeDrawer(): void {
    this.updateState({ drawerOpen: false, selectedOrder: null });
    this.activitiesSubject.next([]);
  }

  checkLotAvailability(lotId: string): void {
    this.doApi.checkLotAvailability(lotId)
      .subscribe({
        next: (availability) => {
          this.lotAvailabilitySubject.next(availability);
        },
        error: () => {
          this.notificationService.error('Failed to check lot availability');
          this.lotAvailabilitySubject.next(null);
        }
      });
  }

  getLotsByItemAndGodown(itemId: string, godownId: string): Observable<LotAvailability[]> {
    return this.doApi.getLotsByItemAndGodown(itemId, godownId);
  }

  validateDOQuantity(lotId: string, quantity: number, excludeDOId?: string): Observable<{ valid: boolean; available: number; message?: string }> {
    return this.doApi.validateDOQuantity(lotId, quantity, excludeDOId);
  }

  createDeliveryOrder(dto: CreateDODto): Observable<DeliveryOrder> {
    return new Observable(observer => {
      this.doApi.createDeliveryOrder(dto).subscribe({
        next: (order) => {
          this.notificationService.success('Delivery order created successfully');
          this.loadDeliveryOrders();
          observer.next(order);
          observer.complete();
        },
        error: (error) => {
          const message = error?.error?.message || 'Failed to create delivery order';
          this.notificationService.error(message);
          observer.error(error);
        }
      });
    });
  }

  updateDeliveryOrder(dto: UpdateDODto): Observable<DeliveryOrder> {
    return new Observable(observer => {
      this.doApi.updateDeliveryOrder(dto).subscribe({
        next: (order) => {
          this.notificationService.success('Delivery order updated successfully');
          this.loadDeliveryOrders();
          if (this.stateSubject.value.selectedOrder?.id === dto.id) {
            this.updateState({ selectedOrder: order });
          }
          observer.next(order);
          observer.complete();
        },
        error: (error) => {
          const message = error?.error?.message || 'Failed to update delivery order';
          this.notificationService.error(message);
          observer.error(error);
        }
      });
    });
  }

  cancelDeliveryOrder(dto: CancelDODto): void {
    if (confirm('Are you sure you want to cancel this delivery order? This will restore the stock quantity.')) {
      this.doApi.cancelDeliveryOrder(dto).subscribe({
        next: (order) => {
          this.notificationService.success('Delivery order cancelled successfully. Stock quantity restored.');
          this.loadDeliveryOrders();
          if (this.stateSubject.value.selectedOrder?.id === dto.id) {
            this.updateState({ selectedOrder: order });
          }
        },
        error: (error) => {
          const message = error?.error?.message || 'Failed to cancel delivery order';
          this.notificationService.error(message);
        }
      });
    }
  }

  deleteDeliveryOrder(id: string): void {
    if (confirm('Are you sure you want to delete this delivery order?')) {
      this.doApi.deleteDeliveryOrder(id).subscribe({
        next: () => {
          this.notificationService.success('Delivery order deleted successfully');
          this.loadDeliveryOrders();
          this.closeDrawer();
        },
        error: () => {
          this.notificationService.error('Failed to delete delivery order');
        }
      });
    }
  }

  printDO(id: string): void {
    this.doApi.printDO(id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `DO-${id}-${new Date().toISOString().split('T')[0]}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
        this.notificationService.success('DO printed successfully');
      },
      error: () => {
        this.notificationService.error('Failed to print DO');
      }
    });
  }

  updateColumns(columns: DOColumnConfig[]): void {
    this.columnsSubject.next(columns);
    localStorage.setItem('do_columns', JSON.stringify(columns));
  }

  resetColumns(): void {
    this.columnsSubject.next(DEFAULT_DO_COLUMNS);
    localStorage.removeItem('do_columns');
  }

  private loadSavedViews(): void {
    const savedViewsJson = localStorage.getItem('do_saved_views');
    if (savedViewsJson) {
      try {
        const views = JSON.parse(savedViewsJson);
        this.savedViewsSubject.next(views);
      } catch (e) {
        console.error('Failed to load saved views', e);
      }
    }
  }

  saveView(view: DOSavedView): void {
    const views = this.savedViewsSubject.value;
    const existingIndex = views.findIndex(v => v.id === view.id);
    
    if (existingIndex >= 0) {
      views[existingIndex] = view;
    } else {
      views.push(view);
    }
    
    this.savedViewsSubject.next(views);
    localStorage.setItem('do_saved_views', JSON.stringify(views));
    this.notificationService.success('View saved successfully');
  }

  loadView(view: DOSavedView): void {
    this.updateState({
      filters: view.filters,
      pageRequest: {
        ...this.stateSubject.value.pageRequest,
        sortField: view.sortField,
        sortOrder: view.sortOrder,
        page: 1
      }
    });
    this.columnsSubject.next(view.columns);
    this.loadDeliveryOrders();
    this.notificationService.success(`Loaded view: ${view.name}`);
  }

  deleteSavedView(viewId: string): void {
    const views = this.savedViewsSubject.value.filter(v => v.id !== viewId);
    this.savedViewsSubject.next(views);
    localStorage.setItem('do_saved_views', JSON.stringify(views));
    this.notificationService.success('View deleted successfully');
  }

  exportDeliveryOrders(): void {
    const filters = this.stateSubject.value.filters;
    this.doApi.exportDeliveryOrders(filters).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `delivery-orders-${new Date().toISOString().split('T')[0]}.xlsx`;
        link.click();
        window.URL.revokeObjectURL(url);
        this.notificationService.success('Delivery orders exported successfully');
      },
      error: () => {
        this.notificationService.error('Failed to export delivery orders');
      }
    });
  }

  navigateToCreate(prefillData?: Partial<CreateDODto>): void {
    this.router.navigate(['/delivery-orders/create'], {
      queryParams: prefillData ? {
        lotId: prefillData.lotId,
        itemId: prefillData.itemId,
        godownId: prefillData.godownId
      } : {}
    });
  }

  navigateToEdit(id: string): void {
    this.router.navigate(['/delivery-orders/edit', id]);
  }

  getDeliveryOrderById(id: string): Observable<DeliveryOrder> {
    return this.doApi.getDeliveryOrderById(id);
  }

  canEditDO(order: DeliveryOrder): boolean {
    return !order.isBilled && order.status !== 'CANCELLED' && order.status !== 'EXPIRED';
  }

  canCancelDO(order: DeliveryOrder): boolean {
    return !order.isBilled && order.status === 'ACTIVE';
  }
}
