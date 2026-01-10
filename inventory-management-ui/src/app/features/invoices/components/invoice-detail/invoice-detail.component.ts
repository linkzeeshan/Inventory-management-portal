import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Invoice } from '../../../../core/services/api/invoices-api.service';
import { InvoicesFacade } from '../../services/invoices.facade';

@Component({
  selector: 'app-invoice-detail',
  templateUrl: './invoice-detail.component.html',
  styleUrls: ['./invoice-detail.component.scss']
})
export class InvoiceDetailComponent implements OnInit, OnDestroy {
  invoice: Invoice | null = null;
  loading = false;
  invoiceId: number | null = null;
  
  // Linked DOs data (will be populated from invoice)
  linkedDOs: any[] = [];
  
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private invoicesFacade: InvoicesFacade
  ) {}

  ngOnInit(): void {
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe(params => {
      const id = params['id'];
      if (id) {
        this.invoiceId = parseInt(id, 10);
        this.loadInvoice();
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadInvoice(): void {
    if (this.invoiceId === null) return;
    
    this.loading = true;
    this.invoicesFacade.getInvoiceById(this.invoiceId).subscribe({
      next: (invoice) => {
        this.invoice = invoice;
        this.loadLinkedDOs();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading invoice:', error);
        this.loading = false;
        alert('Failed to load invoice details.');
        this.goBack();
      }
    });
  }

  loadLinkedDOs(): void {
    // Extract linked DOs from invoice data
    if (this.invoice && (this.invoice as any).deliveryOrders) {
      this.linkedDOs = (this.invoice as any).deliveryOrders;
    }
  }

  downloadPDF(): void {
    if (!this.invoice) return;
    
    this.invoicesFacade.downloadPDF(this.invoice.id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Invoice-${this.invoice!.invoiceNumber}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error) => {
        console.error('Error downloading PDF:', error);
        alert('Failed to download PDF. Please try again.');
      }
    });
  }

  markAsPaid(): void {
    if (!this.invoice) return;
    
    if (confirm(`Mark invoice ${this.invoice.invoiceNumber} as Paid?`)) {
      this.invoicesFacade.markAsPaid(this.invoice.id).subscribe({
        next: () => {
          this.loadInvoice();
        },
        error: (error) => {
          console.error('Error marking as paid:', error);
          alert('Failed to update payment status. Please try again.');
        }
      });
    }
  }

  markAsUnpaid(): void {
    if (!this.invoice) return;
    
    if (confirm(`Mark invoice ${this.invoice.invoiceNumber} as Unpaid?`)) {
      this.invoicesFacade.markAsUnpaid(this.invoice.id).subscribe({
        next: () => {
          this.loadInvoice();
        },
        error: (error) => {
          console.error('Error marking as unpaid:', error);
          alert('Failed to update payment status. Please try again.');
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/invoices']);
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

  getCharges(): any {
    return (this.invoice as any)?.charges || {
      weight: 0,
      tulai: 0,
      plastic: 0,
      bardana: 0,
      cartage: 0
    };
  }

  getTotalCharges(): number {
    const charges = this.getCharges();
    return (charges.weight || 0) + 
           (charges.tulai || 0) + 
           (charges.plastic || 0) + 
           (charges.bardana || 0) + 
           (charges.cartage || 0);
  }

  getSubtotal(): number {
    return (this.invoice?.totalAmount || 0) - this.getTotalCharges();
  }
}
