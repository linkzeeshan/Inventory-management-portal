import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { BookingsFacade } from '../../services/bookings.facade';
import { 
  Booking, 
  BookingStatus, 
  BookingStatusConfig,
  BookingActivity,
  BookingAttachment
} from '../../../../shared/models/booking.model';

@Component({
  selector: 'app-booking-detail',
  templateUrl: './booking-detail.component.html',
  styleUrls: ['./booking-detail.component.scss']
})
export class BookingDetailComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  // Observables from facade
  drawerOpen$ = this.bookingsFacade.drawerOpen$;
  selectedBooking$ = this.bookingsFacade.selectedBooking$;
  drawerTab$ = this.bookingsFacade.drawerTab$;
  selectedBookingActivities$ = this.bookingsFacade.selectedBookingActivities$;
  selectedBookingAttachments$ = this.bookingsFacade.selectedBookingAttachments$;
  loading$ = this.bookingsFacade.loading$;

  // Local state
  activeTab: 'details' | 'activity' | 'attachments' = 'details';
  isMobile = false;
  selectedBooking: Booking | null = null;
  drawerOpen = false;

  // Status config
  BookingStatus = BookingStatus;
  BookingStatusConfig = BookingStatusConfig;

  // Status change options
  statusOptions = Object.keys(BookingStatus).map(key => ({
    label: BookingStatusConfig[key as BookingStatus]?.label || key,
    value: key,
    severity: BookingStatusConfig[key as BookingStatus]?.severity
  }));

  // File upload
  uploadedFiles: File[] = [];

  constructor(
    private bookingsFacade: BookingsFacade,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.checkMobile();
    window.addEventListener('resize', () => this.checkMobile());

    // Subscribe to drawer open state
    this.drawerOpen$.pipe(takeUntil(this.destroy$)).subscribe(open => {
      this.drawerOpen = open;
    });

    // Subscribe to drawer tab changes
    this.drawerTab$.pipe(takeUntil(this.destroy$)).subscribe(tab => {
      this.activeTab = tab;
    });

    // Subscribe to selected booking
    this.selectedBooking$.pipe(takeUntil(this.destroy$)).subscribe(booking => {
      this.selectedBooking = booking;
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private checkMobile(): void {
    this.isMobile = window.innerWidth < 768;
  }

  // Tab change
  onTabChange(tab: 'details' | 'activity' | 'attachments'): void {
    this.bookingsFacade.changeDrawerTab(tab);
  }

  // Close drawer
  onClose(): void {
    this.bookingsFacade.closeDrawer();
  }

  // Edit booking
  onEdit(): void {
    if (this.selectedBooking) {
      this.router.navigate(['/bookings/edit', this.selectedBooking.id]);
      this.bookingsFacade.closeDrawer();
    }
  }

  // Change status
  onStatusChange(newStatus: BookingStatus): void {
    if (this.selectedBooking) {
      this.bookingsFacade.changeStatus(this.selectedBooking.id, newStatus);
    }
  }

  // Delete booking
  onDelete(): void {
    if (this.selectedBooking) {
      if (confirm(`Are you sure you want to delete booking ${this.selectedBooking.number}?`)) {
        this.bookingsFacade.deleteBooking(this.selectedBooking.id);
        this.bookingsFacade.closeDrawer();
      }
    }
  }

  // Duplicate booking
  onDuplicate(): void {
    if (this.selectedBooking) {
      if (confirm(`Duplicate booking ${this.selectedBooking.number}?`)) {
        this.bookingsFacade.duplicateBooking(this.selectedBooking.id);
      }
    }
  }

  // Create stock lot
  onCreateStockLot(): void {
    if (this.selectedBooking) {
      this.router.navigate(['/stock/create'], {
        queryParams: { bookingId: this.selectedBooking.id }
      });
      this.bookingsFacade.closeDrawer();
    }
  }

  // Check if can create stock lot
  canCreateStockLot(): boolean {
    return this.selectedBooking?.status === BookingStatus.GateOutCleared;
  }

  // File upload
  onFileSelect(event: any): void {
    this.uploadedFiles = event.files;
  }

  onFileUpload(): void {
    if (this.selectedBooking && this.uploadedFiles.length > 0) {
      // TODO: Implement file upload
      console.log('Uploading files:', this.uploadedFiles);
      this.uploadedFiles = [];
    }
  }

  onFileRemove(event: any): void {
    this.uploadedFiles = this.uploadedFiles.filter(f => f !== event.file);
  }

  // Download attachment
  onDownloadAttachment(attachment: BookingAttachment): void {
    window.open(attachment.fileUrl, '_blank');
  }

  // Delete attachment
  onDeleteAttachment(attachment: BookingAttachment): void {
    if (confirm(`Delete ${attachment.fileName}?`)) {
      // TODO: Implement delete attachment
      console.log('Deleting attachment:', attachment);
    }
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
  formatCurrency(value: number | undefined): string {
    if (!value) return '$0.00';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  }

  // Format date
  formatDate(date: Date | string | undefined): string {
    if (!date) return '-';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  // Format date time
  formatDateTime(date: Date | string): string {
    if (!date) return '-';
    const d = new Date(date);
    return d.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  // Format file size
  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  }
}
