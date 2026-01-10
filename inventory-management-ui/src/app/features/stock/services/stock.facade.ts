import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, finalize, map } from 'rxjs';
import { Router } from '@angular/router';
import { StockApiService, CreateStockLotDto, UpdateStockLotDto, StockAdjustmentDto } from '../../../core/services/api/stock-api.service';
import { NotificationService } from '../../../core/services/notification.service';
import { 
  StockLot, 
  StockMovement, 
  StockActivity, 
  StockFilters, 
  StockListState,
  StockColumnConfig,
  StockSavedView,
  DEFAULT_STOCK_COLUMNS,
  LOW_STOCK_THRESHOLD
} from '../../../shared/models/stock.model';

@Injectable({
  providedIn: 'root'
})
export class StockFacade {
  private stateSubject = new BehaviorSubject<StockListState>({
    lots: [],
    total: 0,
    loading: false,
    selectedLot: null,
    drawerOpen: false,
    drawerTab: 'details',
    filters: {},
    pageRequest: {
      page: 1,
      pageSize: 10,
      sortField: 'entryDate',
      sortOrder: 'desc'
    }
  });

  private columnsSubject = new BehaviorSubject<StockColumnConfig[]>(DEFAULT_STOCK_COLUMNS);
  private savedViewsSubject = new BehaviorSubject<StockSavedView[]>([]);
  private movementsSubject = new BehaviorSubject<StockMovement[]>([]);
  private activitiesSubject = new BehaviorSubject<StockActivity[]>([]);

  public state$ = this.stateSubject.asObservable();
  public columns$ = this.columnsSubject.asObservable();
  public savedViews$ = this.savedViewsSubject.asObservable();
  public stockMovements$ = this.movementsSubject.asObservable();
  public stockActivities$ = this.activitiesSubject.asObservable();

  public lots$ = this.state$.pipe(map(state => state.lots));
  public totalRecords$ = this.state$.pipe(map(state => state.total));
  public loading$ = this.state$.pipe(map(state => state.loading));
  public selectedLot$ = this.state$.pipe(map(state => state.selectedLot));
  public drawerOpen$ = this.state$.pipe(map(state => state.drawerOpen));
  public drawerTab$ = this.state$.pipe(map(state => state.drawerTab));
  public currentFilters$ = this.state$.pipe(map(state => state.filters));

  constructor(
    private stockApi: StockApiService,
    private notificationService: NotificationService,
    private router: Router
  ) {
    this.loadSavedViews();
  }

  private updateState(partial: Partial<StockListState>): void {
    const currentState = this.stateSubject.value;
    this.stateSubject.next({ ...currentState, ...partial });
  }

  loadStockLots(): void {
    this.updateState({ loading: true });
    const state = this.stateSubject.value;

    const pageRequest = {
      ...state.pageRequest,
      filters: state.filters
    };

    this.stockApi.getStockLots(pageRequest)
      .pipe(finalize(() => this.updateState({ loading: false })))
      .subscribe({
        next: (response) => {
          const lots = response.items.map(lot => ({
            ...lot,
            isLowStock: lot.inHandQuantity <= LOW_STOCK_THRESHOLD
          }));
          this.updateState({
            lots,
            total: response.total
          });
        },
        error: () => {
          this.notificationService.error('Failed to load stock lots');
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
    this.loadStockLots();
  }

  onSort(event: any): void {
    const pageRequest = {
      ...this.stateSubject.value.pageRequest,
      sortField: event.sortField,
      sortOrder: (event.sortOrder === 1 ? 'asc' : 'desc') as 'asc' | 'desc'
    };
    this.updateState({ pageRequest });
    this.loadStockLots();
  }

  onSearch(search: string): void {
    const filters = { ...this.stateSubject.value.filters, search };
    const pageRequest = { ...this.stateSubject.value.pageRequest, page: 1 };
    this.updateState({ filters, pageRequest });
    this.loadStockLots();
  }

  onFilterChange(filters: StockFilters): void {
    const pageRequest = { ...this.stateSubject.value.pageRequest, page: 1 };
    this.updateState({ filters, pageRequest });
    this.loadStockLots();
  }

  setQuickFilter(filterType: 'all' | 'inHand' | 'lowStock'): void {
    let filters: StockFilters = {};
    
    switch (filterType) {
      case 'inHand':
        filters = { inHandOnly: true };
        break;
      case 'lowStock':
        filters = { lowStockOnly: true };
        break;
      case 'all':
      default:
        filters = {};
        break;
    }

    const pageRequest = { ...this.stateSubject.value.pageRequest, page: 1 };
    this.updateState({ filters, pageRequest });
    this.loadStockLots();
  }

  selectLot(lot: StockLot): void {
    this.updateState({ selectedLot: lot, drawerOpen: true, drawerTab: 'details' });
    this.loadLotMovements(lot.id);
    this.loadLotActivities(lot.id);
  }

  private loadLotMovements(lotId: string): void {
    this.stockApi.getStockMovements(lotId)
      .subscribe({
        next: (movements) => {
          this.movementsSubject.next(movements);
        },
        error: () => {
          this.notificationService.error('Failed to load stock movements');
        }
      });
  }

  private loadLotActivities(lotId: string): void {
    this.stockApi.getStockActivities(lotId)
      .subscribe({
        next: (activities) => {
          this.activitiesSubject.next(activities);
        },
        error: () => {
          this.notificationService.error('Failed to load stock activities');
        }
      });
  }

  changeDrawerTab(tab: 'details' | 'movements' | 'activity'): void {
    this.updateState({ drawerTab: tab });
  }

  closeDrawer(): void {
    this.updateState({ drawerOpen: false, selectedLot: null, drawerTab: 'details' });
    this.movementsSubject.next([]);
    this.activitiesSubject.next([]);
  }

  createStockLot(dto: CreateStockLotDto): Observable<StockLot> {
    return new Observable(observer => {
      this.stockApi.createStockLot(dto).subscribe({
        next: (lot) => {
          this.notificationService.success('Stock lot created successfully');
          this.loadStockLots();
          observer.next(lot);
          observer.complete();
        },
        error: (error) => {
          this.notificationService.error('Failed to create stock lot');
          observer.error(error);
        }
      });
    });
  }

  updateStockLot(dto: UpdateStockLotDto): Observable<StockLot> {
    return new Observable(observer => {
      this.stockApi.updateStockLot(dto).subscribe({
        next: (lot) => {
          this.notificationService.success('Stock lot updated successfully');
          this.loadStockLots();
          if (this.stateSubject.value.selectedLot?.id === dto.id) {
            this.updateState({ selectedLot: lot });
          }
          observer.next(lot);
          observer.complete();
        },
        error: (error) => {
          this.notificationService.error('Failed to update stock lot');
          observer.error(error);
        }
      });
    });
  }

  deleteStockLot(id: string): void {
    if (confirm('Are you sure you want to delete this stock lot?')) {
      this.stockApi.deleteStockLot(id).subscribe({
        next: () => {
          this.notificationService.success('Stock lot deleted successfully');
          this.loadStockLots();
          this.closeDrawer();
        },
        error: () => {
          this.notificationService.error('Failed to delete stock lot');
        }
      });
    }
  }

  adjustStock(dto: StockAdjustmentDto): void {
    this.stockApi.adjustStock(dto).subscribe({
      next: () => {
        this.notificationService.success('Stock adjusted successfully');
        this.loadStockLots();
        if (this.stateSubject.value.selectedLot?.id === dto.lotId) {
          this.loadLotMovements(dto.lotId);
        }
      },
      error: () => {
        this.notificationService.error('Failed to adjust stock');
      }
    });
  }

  updateColumns(columns: StockColumnConfig[]): void {
    this.columnsSubject.next(columns);
    localStorage.setItem('stock_columns', JSON.stringify(columns));
  }

  resetColumns(): void {
    this.columnsSubject.next(DEFAULT_STOCK_COLUMNS);
    localStorage.removeItem('stock_columns');
  }

  private loadSavedViews(): void {
    const savedViewsJson = localStorage.getItem('stock_saved_views');
    if (savedViewsJson) {
      try {
        const views = JSON.parse(savedViewsJson);
        this.savedViewsSubject.next(views);
      } catch (e) {
        console.error('Failed to load saved views', e);
      }
    }
  }

  saveView(view: StockSavedView): void {
    const views = this.savedViewsSubject.value;
    const existingIndex = views.findIndex(v => v.id === view.id);
    
    if (existingIndex >= 0) {
      views[existingIndex] = view;
    } else {
      views.push(view);
    }
    
    this.savedViewsSubject.next(views);
    localStorage.setItem('stock_saved_views', JSON.stringify(views));
    this.notificationService.success('View saved successfully');
  }

  loadView(view: StockSavedView): void {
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
    this.loadStockLots();
    this.notificationService.success(`Loaded view: ${view.name}`);
  }

  deleteSavedView(viewId: string): void {
    const views = this.savedViewsSubject.value.filter(v => v.id !== viewId);
    this.savedViewsSubject.next(views);
    localStorage.setItem('stock_saved_views', JSON.stringify(views));
    this.notificationService.success('View deleted successfully');
  }

  exportStockLots(): void {
    const filters = this.stateSubject.value.filters;
    this.stockApi.exportStockLots(filters).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `stock-lots-${new Date().toISOString().split('T')[0]}.xlsx`;
        link.click();
        window.URL.revokeObjectURL(url);
        this.notificationService.success('Stock lots exported successfully');
      },
      error: () => {
        this.notificationService.error('Failed to export stock lots');
      }
    });
  }

  navigateToCreateDO(lot: StockLot): void {
    this.router.navigate(['/delivery-orders/create'], {
      queryParams: {
        lotId: lot.id,
        lotNo: lot.lotNo,
        godownId: lot.godownId,
        itemId: lot.itemId
      }
    });
  }

  getStockLotById(id: string): Observable<StockLot> {
    return this.stockApi.getStockLotById(id);
  }
}
