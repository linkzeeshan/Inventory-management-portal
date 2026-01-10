import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, finalize, tap, map } from 'rxjs';
import { Router, ActivatedRoute } from '@angular/router';
import { 
  BookingsApiService, 
  BookingPageRequest 
} from '../../../core/services/api/bookings-api.service';
import { 
  Booking, 
  BookingFilters, 
  BookingStatus,
  CreateBookingRequest,
  UpdateBookingRequest,
  ChangeBookingStatusRequest,
  BookingActivity,
  BookingAttachment,
  BookingSavedView,
  BookingColumnConfig,
  DefaultBookingColumns
} from '../../../shared/models/booking.model';
import { NotificationService } from '../../../core/services/notification.service';

interface BookingsState {
  bookings: Booking[];
  total: number;
  totalPages: number;
  loading: boolean;
  selectedBooking: Booking | null;
  selectedBookingActivities: BookingActivity[];
  selectedBookingAttachments: BookingAttachment[];
  drawerOpen: boolean;
  drawerTab: 'details' | 'activity' | 'attachments';
  pageRequest: BookingPageRequest;
  filters: BookingFilters;
  activeStatusTab: BookingStatus | 'all';
  columns: BookingColumnConfig[];
  savedViews: BookingSavedView[];
  activeSavedView: BookingSavedView | null;
}

@Injectable({
  providedIn: 'root'
})
export class BookingsFacade {
  private stateSubject = new BehaviorSubject<BookingsState>({
    bookings: [],
    total: 0,
    totalPages: 0,
    loading: false,
    selectedBooking: null,
    selectedBookingActivities: [],
    selectedBookingAttachments: [],
    drawerOpen: false,
    drawerTab: 'details',
    pageRequest: {
      page: 1,
      pageSize: 25,
      sortField: 'bookingDate',
      sortOrder: 'desc'
    },
    filters: {},
    activeStatusTab: 'all',
    columns: [...DefaultBookingColumns],
    savedViews: [],
    activeSavedView: null
  });

  public state$ = this.stateSubject.asObservable();

  constructor(
    private bookingsApi: BookingsApiService,
    private notificationService: NotificationService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.initialize();
  }

  private initialize(): void {
    this.loadSavedViews();
    this.initializeFromQueryParams();
  }

  private initializeFromQueryParams(): void {
    this.route.queryParams.subscribe(params => {
      const filters: BookingFilters = {};
      
      if (params['status']) {
        filters.status = params['status'].split(',') as BookingStatus[];
      }
      if (params['search']) {
        filters.search = params['search'];
      }
      if (params['companyId']) {
        filters.companyId = params['companyId'];
      }
      if (params['partyId']) {
        filters.partyId = params['partyId'];
      }

      const pageRequest: BookingPageRequest = {
        page: parseInt(params['page']) || 1,
        pageSize: parseInt(params['pageSize']) || 25,
        sortField: params['sortField'] || 'bookingDate',
        sortOrder: params['sortOrder'] || 'desc',
        filters
      };

      this.updateState({ pageRequest, filters });
      this.loadBookings();
    });
  }

  private updateState(partial: Partial<BookingsState>): void {
    const currentState = this.stateSubject.value;
    this.stateSubject.next({ ...currentState, ...partial });
  }

  private updateQueryParams(): void {
    const state = this.stateSubject.value;
    const queryParams: any = {
      page: state.pageRequest.page,
      pageSize: state.pageRequest.pageSize,
      sortField: state.pageRequest.sortField,
      sortOrder: state.pageRequest.sortOrder
    };

    if (state.filters.search) {
      queryParams.search = state.filters.search;
    }
    if (state.filters.status && state.filters.status.length > 0) {
      queryParams.status = state.filters.status.join(',');
    }

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams,
      queryParamsHandling: 'merge'
    });
  }

  // Load bookings with current filters
  loadBookings(): void {
    this.updateState({ loading: true });
    const state = this.stateSubject.value;

    this.bookingsApi.getBookings(state.pageRequest)
      .pipe(finalize(() => this.updateState({ loading: false })))
      .subscribe({
        next: (response) => {
          this.updateState({
            bookings: response.items,
            total: response.total,
            totalPages: response.totalPages
          });
        },
        error: () => {
          this.notificationService.error('Failed to load bookings');
        }
      });
  }

  // Page change handler
  onPageChange(page: number, pageSize: number): void {
    const state = this.stateSubject.value;
    const pageRequest = { ...state.pageRequest, page, pageSize };
    this.updateState({ pageRequest });
    this.updateQueryParams();
    this.loadBookings();
  }

  // Sort change handler
  onSortChange(sortField: string, sortOrder: 'asc' | 'desc'): void {
    const state = this.stateSubject.value;
    const pageRequest = { ...state.pageRequest, sortField, sortOrder, page: 1 };
    this.updateState({ pageRequest });
    this.updateQueryParams();
    this.loadBookings();
  }

  // Search handler with debounce
  onSearch(search: string): void {
    const state = this.stateSubject.value;
    const filters = { ...state.filters, search };
    const pageRequest = { ...state.pageRequest, filters, page: 1 };
    this.updateState({ filters, pageRequest });
    this.updateQueryParams();
    this.loadBookings();
  }

  // Filter change handler
  onFilterChange(filters: BookingFilters): void {
    const state = this.stateSubject.value;
    const pageRequest = { ...state.pageRequest, filters, page: 1 };
    this.updateState({ filters, pageRequest });
    this.updateQueryParams();
    this.loadBookings();
  }

  // Clear all filters
  clearFilters(): void {
    const state = this.stateSubject.value;
    const filters: BookingFilters = {};
    const pageRequest = { ...state.pageRequest, filters, page: 1 };
    this.updateState({ filters, pageRequest, activeStatusTab: 'all' });
    this.updateQueryParams();
    this.loadBookings();
  }

  // Status tab change
  onStatusTabChange(status: BookingStatus | 'all'): void {
    const state = this.stateSubject.value;
    const filters: BookingFilters = { ...state.filters };
    
    if (status === 'all') {
      delete filters.status;
    } else {
      filters.status = [status];
    }
    
    const pageRequest = { ...state.pageRequest, filters, page: 1 };
    this.updateState({ filters, pageRequest, activeStatusTab: status });
    this.updateQueryParams();
    this.loadBookings();
  }

  // Select booking and open drawer
  selectBooking(booking: Booking): void {
    this.updateState({ 
      selectedBooking: booking, 
      drawerOpen: true,
      drawerTab: 'details'
    });
    this.loadBookingDetails(booking.id);
  }

  // Get booking by ID (for form component)
  getBookingById(bookingId: string): Observable<Booking> {
    return this.bookingsApi.getBookingById(bookingId);
  }

  // Load booking details (activities and attachments)
  private loadBookingDetails(bookingId: string): void {
    this.bookingsApi.getBookingActivities(bookingId).subscribe({
      next: (activities) => {
        this.updateState({ selectedBookingActivities: activities });
      },
      error: () => {
        this.notificationService.error('Failed to load booking activities');
      }
    });

    this.bookingsApi.getBookingAttachments(bookingId).subscribe({
      next: (attachments) => {
        this.updateState({ selectedBookingAttachments: attachments });
      },
      error: () => {
        this.notificationService.error('Failed to load booking attachments');
      }
    });
  }

  // Change drawer tab
  changeDrawerTab(tab: 'details' | 'activity' | 'attachments'): void {
    this.updateState({ drawerTab: tab });
  }

  // Close drawer
  closeDrawer(): void {
    this.updateState({ 
      drawerOpen: false, 
      selectedBooking: null,
      selectedBookingActivities: [],
      selectedBookingAttachments: []
    });
  }

  // Create booking
  createBooking(request: CreateBookingRequest): Observable<Booking> {
    this.updateState({ loading: true });
    
    return this.bookingsApi.createBooking(request).pipe(
      tap((booking) => {
        this.notificationService.success('Booking created successfully');
        this.loadBookings();
      }),
      finalize(() => this.updateState({ loading: false }))
    );
  }

  // Update booking
  updateBooking(id: string, request: UpdateBookingRequest): Observable<Booking> {
    this.updateState({ loading: true });
    
    return this.bookingsApi.updateBooking(id, request).pipe(
      tap((booking) => {
        this.notificationService.success('Booking updated successfully');
        this.loadBookings();
        if (this.stateSubject.value.selectedBooking?.id === id) {
          this.updateState({ selectedBooking: booking });
        }
      }),
      finalize(() => this.updateState({ loading: false }))
    );
  }

  // Change status
  changeStatus(id: string, newStatus: BookingStatus, notes?: string): void {
    this.updateState({ loading: true });
    
    const request: ChangeBookingStatusRequest = { id, newStatus, notes };
    
    this.bookingsApi.changeStatus(request)
      .pipe(finalize(() => this.updateState({ loading: false })))
      .subscribe({
        next: (booking) => {
          this.notificationService.success('Status updated successfully');
          this.loadBookings();
          if (this.stateSubject.value.selectedBooking?.id === id) {
            this.updateState({ selectedBooking: booking });
          }
        },
        error: () => {
          this.notificationService.error('Failed to update status');
        }
      });
  }

  // Delete booking
  deleteBooking(id: string): void {
    this.updateState({ loading: true });
    
    this.bookingsApi.deleteBooking(id)
      .pipe(finalize(() => this.updateState({ loading: false })))
      .subscribe({
        next: () => {
          this.notificationService.success('Booking deleted successfully');
          this.loadBookings();
          this.closeDrawer();
        },
        error: () => {
          this.notificationService.error('Failed to delete booking');
        }
      });
  }

  // Duplicate booking
  duplicateBooking(id: string): void {
    this.updateState({ loading: true });
    
    this.bookingsApi.duplicateBooking(id)
      .pipe(finalize(() => this.updateState({ loading: false })))
      .subscribe({
        next: (booking) => {
          this.notificationService.success('Booking duplicated successfully');
          this.loadBookings();
          this.selectBooking(booking);
        },
        error: () => {
          this.notificationService.error('Failed to duplicate booking');
        }
      });
  }

  // Upload attachment
  uploadAttachment(bookingId: string, file: File, category: string): void {
    this.bookingsApi.uploadAttachment(bookingId, file, category).subscribe({
      next: (attachment) => {
        this.notificationService.success('Attachment uploaded successfully');
        const state = this.stateSubject.value;
        const attachments = [...state.selectedBookingAttachments, attachment];
        this.updateState({ selectedBookingAttachments: attachments });
      },
      error: () => {
        this.notificationService.error('Failed to upload attachment');
      }
    });
  }

  // Delete attachment
  deleteAttachment(bookingId: string, attachmentId: string): void {
    this.bookingsApi.deleteAttachment(bookingId, attachmentId).subscribe({
      next: () => {
        this.notificationService.success('Attachment deleted successfully');
        const state = this.stateSubject.value;
        const attachments = state.selectedBookingAttachments.filter(a => a.id !== attachmentId);
        this.updateState({ selectedBookingAttachments: attachments });
      },
      error: () => {
        this.notificationService.error('Failed to delete attachment');
      }
    });
  }

  // Export bookings
  exportBookings(): void {
    const state = this.stateSubject.value;
    this.bookingsApi.exportBookings(state.filters).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `bookings-${new Date().toISOString()}.xlsx`;
        link.click();
        window.URL.revokeObjectURL(url);
        this.notificationService.success('Bookings exported successfully');
      },
      error: () => {
        this.notificationService.error('Failed to export bookings');
      }
    });
  }

  // Column configuration
  updateColumnConfig(columns: BookingColumnConfig[]): void {
    this.updateState({ columns });
    localStorage.setItem('booking-columns', JSON.stringify(columns));
  }

  resetColumnConfig(): void {
    this.updateState({ columns: [...DefaultBookingColumns] });
    localStorage.removeItem('booking-columns');
  }

  // Saved views
  private loadSavedViews(): void {
    this.bookingsApi.getSavedViews().subscribe({
      next: (views) => {
        this.updateState({ savedViews: views });
      },
      error: () => {
        console.error('Failed to load saved views');
      }
    });
  }

  applySavedView(view: BookingSavedView): void {
    const pageRequest: BookingPageRequest = {
      page: 1,
      pageSize: 25,
      sortField: view.sortField || 'bookingDate',
      sortOrder: view.sortOrder || 'desc',
      filters: view.filters
    };
    
    this.updateState({ 
      pageRequest, 
      filters: view.filters,
      columns: DefaultBookingColumns.map(col => {
        const savedCol = view.columns.find(c => c === col.field);
        return { ...col, visible: savedCol !== undefined };
      }),
      activeSavedView: view
    });
    
    this.updateQueryParams();
    this.loadBookings();
  }

  saveCurrentView(name: string, isDefault: boolean = false): void {
    const state = this.stateSubject.value;
    const view: Partial<BookingSavedView> = {
      name,
      filters: state.filters,
      columns: state.columns.filter(c => c.visible).map(c => c.field),
      sortField: state.pageRequest.sortField,
      sortOrder: state.pageRequest.sortOrder,
      isDefault,
      userId: '' // Will be set by backend
    };

    this.bookingsApi.saveView(view).subscribe({
      next: (savedView) => {
        this.notificationService.success('View saved successfully');
        this.loadSavedViews();
      },
      error: () => {
        this.notificationService.error('Failed to save view');
      }
    });
  }

  deleteSavedView(id: string): void {
    this.bookingsApi.deleteView(id).subscribe({
      next: () => {
        this.notificationService.success('View deleted successfully');
        this.loadSavedViews();
      },
      error: () => {
        this.notificationService.error('Failed to delete view');
      }
    });
  }

  // Observables for components
  get bookings$(): Observable<Booking[]> {
    return this.state$.pipe(map(state => state.bookings));
  }

  get loading$(): Observable<boolean> {
    return this.state$.pipe(map(state => state.loading));
  }

  get selectedBooking$(): Observable<Booking | null> {
    return this.state$.pipe(map(state => state.selectedBooking));
  }

  get selectedBookingActivities$(): Observable<BookingActivity[]> {
    return this.state$.pipe(map(state => state.selectedBookingActivities));
  }

  get selectedBookingAttachments$(): Observable<BookingAttachment[]> {
    return this.state$.pipe(map(state => state.selectedBookingAttachments));
  }

  get drawerOpen$(): Observable<boolean> {
    return this.state$.pipe(map(state => state.drawerOpen));
  }

  get drawerTab$(): Observable<'details' | 'activity' | 'attachments'> {
    return this.state$.pipe(map(state => state.drawerTab));
  }

  get filters$(): Observable<BookingFilters> {
    return this.state$.pipe(map(state => state.filters));
  }

  get activeStatusTab$(): Observable<BookingStatus | 'all'> {
    return this.state$.pipe(map(state => state.activeStatusTab));
  }

  get columns$(): Observable<BookingColumnConfig[]> {
    return this.state$.pipe(map(state => state.columns));
  }

  get savedViews$(): Observable<BookingSavedView[]> {
    return this.state$.pipe(map(state => state.savedViews));
  }

  get totalRecords$(): Observable<number> {
    return this.state$.pipe(map(state => state.total));
  }
}
