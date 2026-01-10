import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, Subject, takeUntil } from 'rxjs';
import { Invoice } from '../../../../core/services/api/invoices-api.service';
import { TableColumn, TableAction, PageRequest } from '../../../../shared/models/table.model';
import { InvoicesFacade } from '../../services/invoices.facade';

@Component({
  selector: 'app-invoices-list',
  templateUrl: './invoices-list.component.html',
  styleUrls: ['./invoices-list.component.scss']
})
export class InvoicesListComponent implements OnInit, OnDestroy {
  invoices$: Observable<Invoice[]>;
  loading$: Observable<boolean>;
  totalRecords = 0;
  
  // Filters
  selectedPaymentStatus: string | null = null;
  searchTerm = '';
  dateRange: Date[] | null = null;
  
  private destroy$ = new Subject<void>();

  columns: TableColumn[] = [
    { field: 'invoiceNumber', header: 'Invoice #', sortable: true, width: '140px' },
    { field: 'invoiceDate', header: 'Invoice Date', sortable: true, type: 'date', width: '130px' },
    { field: 'buyerName', header: 'Buyer', sortable: true },
    { field: 'linkedDOs', header: 'Linked DO(s)', sortable: false, width: '150px' },
    { field: 'totalAmount', header: 'Total Amount', sortable: true, type: 'number', width: '140px' },
    { field: 'paymentStatus', header: 'Payment Status', sortable: true, type: 'status', width: '140px' }
  ];

  actions: TableAction[] = [
    {
      label: 'View',
      icon: 'pi pi-eye',
      command: (row: Invoice) => this.viewInvoice(row),
      severity: 'info'
    },
    {
      label: 'Download PDF',
      icon: 'pi pi-download',
      command: (row: Invoice) => this.downloadPDF(row),
      severity: 'secondary'
    },
    {
      label: 'Mark as Paid',
      icon: 'pi pi-check',
      command: (row: Invoice) => this.markAsPaid(row),
      severity: 'success',
      visible: (row: Invoice) => row.paymentStatus !== 'Paid'
    },
    {
      label: 'Mark as Unpaid',
      icon: 'pi pi-times',
      command: (row: Invoice) => this.markAsUnpaid(row),
      severity: 'warning',
      visible: (row: Invoice) => row.paymentStatus === 'Paid'
    }
  ];

  paymentStatusOptions = [
    { label: 'Paid', value: 'Paid' },
    { label: 'Unpaid', value: 'Unpaid' },
    { label: 'Partial', value: 'Partial' }
  ];

  constructor(
    private invoicesFacade: InvoicesFacade,
    private router: Router
  ) {
    this.invoices$ = this.invoicesFacade.invoices$;
    this.loading$ = this.invoicesFacade.loading$;
  }

  ngOnInit(): void {
    this.loadInvoices();
    
    // Subscribe to invoices to get total count
    this.invoices$.pipe(takeUntil(this.destroy$)).subscribe(invoices => {
      this.totalRecords = invoices.length;
    });
  }
  
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  
  loadInvoices(): void {
    this.invoicesFacade.loadInvoices();
  }

  onPageChange(pageRequest: PageRequest): void {
    // Handle pagination if needed
  }

  onSearch(search: string): void {
    this.searchTerm = search;
    // Implement search logic
  }

  onFilterChange(filters: Record<string, any>): void {
    if (filters['paymentStatus']) {
      this.selectedPaymentStatus = filters['paymentStatus'];
    }
    if (filters['dateRange']) {
      this.dateRange = filters['dateRange'];
    }
  }
  
  filterByPaymentStatus(status: string | null): void {
    this.selectedPaymentStatus = status;
    // Apply filter logic
  }
  
  clearFilters(): void {
    this.selectedPaymentStatus = null;
    this.searchTerm = '';
    this.dateRange = null;
  }

  viewInvoice(invoice: Invoice): void {
    this.router.navigate(['/invoices/view', invoice.id]);
  }

  downloadPDF(invoice: Invoice): void {
    this.invoicesFacade.downloadPDF(invoice.id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Invoice-${invoice.invoiceNumber}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error) => {
        console.error('Error downloading PDF:', error);
        alert('Failed to download PDF. Please try again.');
      }
    });
  }
  
  markAsPaid(invoice: Invoice): void {
    if (confirm(`Mark invoice ${invoice.invoiceNumber} as Paid?`)) {
      this.invoicesFacade.markAsPaid(invoice.id).subscribe({
        next: () => {
          // Success handled by facade
        },
        error: (error) => {
          console.error('Error marking as paid:', error);
          alert('Failed to update payment status. Please try again.');
        }
      });
    }
  }
  
  markAsUnpaid(invoice: Invoice): void {
    if (confirm(`Mark invoice ${invoice.invoiceNumber} as Unpaid?`)) {
      this.invoicesFacade.markAsUnpaid(invoice.id).subscribe({
        next: () => {
          // Success handled by facade
        },
        error: (error) => {
          console.error('Error marking as unpaid:', error);
          alert('Failed to update payment status. Please try again.');
        }
      });
    }
  }

  createNewInvoice(): void {
    this.router.navigate(['/invoices/create']);
  }
  
  getPaymentStatusSeverity(status: string): 'success' | 'info' | 'warning' | 'danger' | 'secondary' | 'contrast' | undefined {
    switch (status) {
      case 'Paid':
        return 'success';
      case 'Unpaid':
        return 'danger';
      case 'Partial':
        return 'warning';
      default:
        return 'info';
    }
  }
  
  getLinkedDOsDisplay(invoice: Invoice): string {
    // Assuming invoice has deliveryOrderIds array
    const doIds = (invoice as any).deliveryOrderIds || [];
    if (doIds.length === 0) return 'N/A';
    if (doIds.length === 1) return `1 DO`;
    return `${doIds.length} DOs`;
  }
}
