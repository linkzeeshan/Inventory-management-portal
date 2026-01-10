import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, takeUntil, debounceTime, distinctUntilChanged } from 'rxjs';
import { BookingsFacade } from '../../services/bookings.facade';
import { 
  Booking, 
  BookingStatus, 
  BookingStatusConfig,
  BookingFilters,
  BookingColumnConfig
} from '../../../../shared/models/booking.model';

interface StatusTab {
  label: string;
  value: BookingStatus | 'all';
  count?: number;
}

@Component({
  selector: 'app-bookings-list',
  templateUrl: './bookings-list.component.html',
  styleUrls: ['./bookings-list.component.scss']
})
export class BookingsListComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<string>();

  // Observables from facade
  bookings$ = this.bookingsFacade.bookings$;
  loading$ = this.bookingsFacade.loading$;
  totalRecords$ = this.bookingsFacade.totalRecords$;
  filters$ = this.bookingsFacade.filters$;
  activeStatusTab$ = this.bookingsFacade.activeStatusTab$;
  columns$ = this.bookingsFacade.columns$;
  savedViews$ = this.bookingsFacade.savedViews$;
  drawerOpen$ = this.bookingsFacade.drawerOpen$;
  selectedBooking$ = this.bookingsFacade.selectedBooking$;

  // Local state
  searchText = '';
  showFilters = false;
  showColumnConfig = false;
  showSavedViews = false;
  isMobile = false;

  // Status tabs configuration
  statusTabs: StatusTab[] = [
    { label: 'All', value: 'all' },
    { label: 'TT Payable', value: BookingStatus.TTPayable },
    { label: 'Waiting for Documents', value: BookingStatus.WaitingForDocuments },
    { label: 'Bank In Process', value: BookingStatus.BankInProcess },
    { label: 'Customs In Process', value: BookingStatus.CustomsInProcess },
    { label: 'Gate Out Cleared', value: BookingStatus.GateOutCleared },
    { label: 'Cancelled', value: BookingStatus.Cancelled }
  ];

  // Filter options (will be loaded from master data)
  companyOptions: any[] = [];
  partyOptions: any[] = [];
  countryOptions: any[] = [];
  shippingLineOptions: any[] = [];
  agentOptions: any[] = [];
  bankOptions: any[] = [];

  // Current filters
  currentFilters: BookingFilters = {};

  // Pagination
  currentPage = 1;
  pageSize = 25;
  pageSizeOptions = [10, 25, 50, 100];

  // Status config for display
  BookingStatus = BookingStatus;
  BookingStatusConfig = BookingStatusConfig;

  constructor(
    private bookingsFacade: BookingsFacade,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.checkMobile();
    window.addEventListener('resize', () => this.checkMobile());

    // Setup search debounce
    this.searchSubject.pipe(
      debounceTime(400),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(search => {
      this.bookingsFacade.onSearch(search);
    });

    // Subscribe to filters
    this.filters$.pipe(takeUntil(this.destroy$)).subscribe(filters => {
      this.currentFilters = filters;
      this.searchText = filters.search || '';
    });

    // Load master data for filters
    this.loadFilterOptions();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private checkMobile(): void {
    this.isMobile = window.innerWidth < 768;
  }

  private loadFilterOptions(): void {
    // TODO: Load from master data API
    // For now, using placeholder data
    this.companyOptions = [];
    this.partyOptions = [];
    this.countryOptions = [];
    this.shippingLineOptions = [];
    this.agentOptions = [];
    this.bankOptions = [];
  }

  // Search handler
  onSearchChange(search: string): void {
    this.searchText = search;
    this.searchSubject.next(search);
  }

  onSearchClear(): void {
    this.searchText = '';
    this.searchSubject.next('');
  }

  // Status tab change
  onStatusTabChange(status: BookingStatus | 'all'): void {
    this.bookingsFacade.onStatusTabChange(status);
  }

  // Filter handlers
  toggleFilters(): void {
    this.showFilters = !this.showFilters;
  }

  onFilterApply(filters: BookingFilters): void {
    this.bookingsFacade.onFilterChange(filters);
    this.showFilters = false;
  }

  onFilterClear(): void {
    this.currentFilters = {};
    this.bookingsFacade.clearFilters();
  }

  hasActiveFilters(): boolean {
    return Object.keys(this.currentFilters).some(key => {
      const value = this.currentFilters[key as keyof BookingFilters];
      return value !== undefined && value !== null && value !== '';
    });
  }

  // Pagination handlers
  onPageChange(event: any): void {
    this.currentPage = event.page + 1;
    this.pageSize = event.rows;
    this.bookingsFacade.onPageChange(this.currentPage, this.pageSize);
  }

  // Sort handler
  onSort(event: any): void {
    const sortField = event.field;
    const sortOrder = event.order === 1 ? 'asc' : 'desc';
    this.bookingsFacade.onSortChange(sortField, sortOrder);
  }

  // Row selection
  onRowClick(booking: Booking): void {
    this.bookingsFacade.selectBooking(booking);
  }

  // Action handlers
  onViewBooking(booking: Booking): void {
    this.bookingsFacade.selectBooking(booking);
  }

  onEditBooking(booking: Booking): void {
    this.router.navigate(['/bookings/edit', booking.id]);
  }

  onDuplicateBooking(booking: Booking): void {
    if (confirm(`Duplicate booking ${booking.number}?`)) {
      this.bookingsFacade.duplicateBooking(booking.id);
    }
  }

  onDeleteBooking(booking: Booking): void {
    if (confirm(`Are you sure you want to delete booking ${booking.number}?`)) {
      this.bookingsFacade.deleteBooking(booking.id);
    }
  }

  onCancelBooking(booking: Booking): void {
    if (confirm(`Cancel booking ${booking.number}?`)) {
      this.bookingsFacade.changeStatus(booking.id, BookingStatus.Cancelled);
    }
  }

  // Status change (inline)
  onStatusChange(booking: Booking, newStatus: BookingStatus): void {
    this.bookingsFacade.changeStatus(booking.id, newStatus);
  }

  // Check if status change is allowed
  canChangeStatus(booking: Booking): boolean {
    return booking.status !== BookingStatus.Cancelled;
  }

  // Check if can create stock lot
  canCreateStockLot(booking: Booking): boolean {
    return booking.status === BookingStatus.GateOutCleared;
  }

  onCreateStockLot(booking: Booking): void {
    this.router.navigate(['/stock/create'], { 
      queryParams: { bookingId: booking.id } 
    });
  }

  // New booking
  onCreateBooking(): void {
    this.router.navigate(['/bookings/create']);
  }

  // Export
  onExport(): void {
    this.bookingsFacade.exportBookings();
  }

  // Column configuration
  toggleColumnConfig(): void {
    this.showColumnConfig = !this.showColumnConfig;
  }

  onColumnConfigChange(columns: BookingColumnConfig[]): void {
    this.bookingsFacade.updateColumnConfig(columns);
  }

  onColumnConfigReset(): void {
    this.bookingsFacade.resetColumnConfig();
  }

  // Saved views
  toggleSavedViews(): void {
    this.showSavedViews = !this.showSavedViews;
  }

  onApplySavedView(view: any): void {
    this.bookingsFacade.applySavedView(view);
    this.showSavedViews = false;
  }

  onSaveCurrentView(name: string): void {
    this.bookingsFacade.saveCurrentView(name);
  }

  onDeleteSavedView(viewId: string): void {
    if (confirm('Delete this saved view?')) {
      this.bookingsFacade.deleteSavedView(viewId);
    }
  }

  // Drawer
  onCloseDrawer(): void {
    this.bookingsFacade.closeDrawer();
  }

  // Get status badge severity
  getStatusSeverity(status: BookingStatus): 'success' | 'secondary' | 'info' | 'warning' | 'danger' | 'contrast' {
    const severity = BookingStatusConfig[status]?.severity || 'secondary';
    return severity as 'success' | 'secondary' | 'info' | 'warning' | 'danger' | 'contrast';
  }

  // Get status label
  getStatusLabel(status: BookingStatus): string {
    return BookingStatusConfig[status]?.label || status;
  }

  // Format currency
  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  }

  // Format date
  formatDate(date: Date | string): string {
    if (!date) return '-';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  // Track by function for performance
  trackByBookingId(index: number, booking: Booking): string {
    return booking.id;
  }

  // Get menu items for a booking row
  getRowMenuItems(booking: Booking): any[] {
    return [
      {
        label: 'View',
        icon: 'pi pi-eye',
        command: () => this.onViewBooking(booking)
      },
      {
        label: 'Edit',
        icon: 'pi pi-pencil',
        command: () => this.onEditBooking(booking)
      },
      {
        label: 'Duplicate',
        icon: 'pi pi-copy',
        command: () => this.onDuplicateBooking(booking)
      },
      {
        separator: true,
        visible: this.canCreateStockLot(booking)
      },
      {
        label: 'Create Stock Lot',
        icon: 'pi pi-box',
        command: () => this.onCreateStockLot(booking),
        visible: this.canCreateStockLot(booking)
      },
      {
        separator: true
      },
      {
        label: 'Cancel Booking',
        icon: 'pi pi-ban',
        command: () => this.onCancelBooking(booking),
        visible: this.canChangeStatus(booking)
      },
      {
        label: 'Delete',
        icon: 'pi pi-trash',
        command: () => this.onDeleteBooking(booking),
        styleClass: 'text-red-500'
      }
    ];
  }
}
