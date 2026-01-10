import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { InvoicesApiService, Invoice } from '../../../core/services/api/invoices-api.service';

interface InvoicesState {
  invoices: Invoice[];
  selectedInvoice: Invoice | null;
  loading: boolean;
  error: string | null;
  total: number;
  page: number;
  pageSize: number;
}

@Injectable({
  providedIn: 'root'
})
export class InvoicesFacade {
  private stateSubject = new BehaviorSubject<InvoicesState>({
    invoices: [],
    selectedInvoice: null,
    loading: false,
    error: null,
    total: 0,
    page: 1,
    pageSize: 10
  });

  state$ = this.stateSubject.asObservable();
  invoices$ = new BehaviorSubject<Invoice[]>([]);
  selectedInvoice$ = new BehaviorSubject<Invoice | null>(null);
  loading$ = new BehaviorSubject<boolean>(false);

  constructor(private invoicesApi: InvoicesApiService) {
    this.loadInvoices();
  }

  loadInvoices(): void {
    this.loading$.next(true);
    this.invoicesApi.getInvoices().subscribe({
      next: (response) => {
        this.invoices$.next(response.items);
        this.loading$.next(false);
      },
      error: () => {
        this.loading$.next(false);
      }
    });
  }

  getInvoiceById(id: number): Observable<Invoice> {
    // API doesn't have getById, so get from list
    return new Observable(observer => {
      const invoice = this.invoices$.value.find(inv => inv.id === id);
      if (invoice) {
        observer.next(invoice);
        observer.complete();
      } else {
        observer.error('Invoice not found');
      }
    });
  }

  createInvoice(data: any): Observable<Invoice> {
    this.loading$.next(true);
    return this.invoicesApi.createInvoice(data).pipe(
      tap(() => {
        this.loading$.next(false);
        this.loadInvoices();
      })
    );
  }

  updateInvoice(id: number, data: any): Observable<Invoice> {
    this.loading$.next(true);
    return this.invoicesApi.updateInvoice(id, data).pipe(
      tap(() => {
        this.loading$.next(false);
        this.loadInvoices();
      })
    );
  }

  deleteInvoice(id: number): void {
    this.loading$.next(true);
    this.invoicesApi.deleteInvoice(id).subscribe({
      next: () => {
        this.loading$.next(false);
        this.loadInvoices();
      },
      error: () => {
        this.loading$.next(false);
      }
    });
  }

  markAsPaid(id: number): Observable<Invoice> {
    return this.invoicesApi.updatePaymentStatus(id, 'Paid').pipe(
      tap(() => this.loadInvoices())
    );
  }

  markAsUnpaid(id: number): Observable<Invoice> {
    return this.invoicesApi.updatePaymentStatus(id, 'Unpaid').pipe(
      tap(() => this.loadInvoices())
    );
  }

  downloadPDF(id: number): Observable<Blob> {
    return this.invoicesApi.downloadInvoicePdf(id);
  }

  selectInvoice(invoice: Invoice): void {
    this.selectedInvoice$.next(invoice);
  }

  clearSelection(): void {
    this.selectedInvoice$.next(null);
  }
}
