import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DeliveryOrdersFacade } from '../../services/delivery-orders.facade';
import { DeliveryOrder } from '../../../../core/services/api/delivery-orders-api.service';
import { TableColumn, TableAction, PageRequest } from '../../../../shared/models/table.model';

@Component({
  selector: 'app-delivery-orders-list',
  templateUrl: './delivery-orders-list.component.html',
  styleUrls: ['./delivery-orders-list.component.scss']
})
export class DeliveryOrdersListComponent implements OnInit {
  deliveryOrders$ = this.deliveryOrdersFacade.orders$;
  loading$ = this.deliveryOrdersFacade.loading$;
  selectedOrder$ = this.deliveryOrdersFacade.selectedOrder$;
  drawerOpen$ = this.deliveryOrdersFacade.drawerOpen$;

  totalRecords = 0;

  columns: TableColumn[] = [
    { field: 'doNumber', header: 'DO #', sortable: true, width: '120px' },
    { field: 'doDate', header: 'DO Date', sortable: true, type: 'date', width: '120px' },
    { field: 'buyerName', header: 'Buyer', sortable: true },
    { field: 'itemName', header: 'Item', sortable: true },
    { field: 'lotNo', header: 'Lot #', sortable: true, width: '120px' },
    { field: 'quantity', header: 'Quantity', sortable: true, type: 'number', width: '100px' },
    { field: 'brokerName', header: 'Broker', sortable: true },
    { field: 'godownName', header: 'Godown', sortable: true },
    { field: 'weightOption', header: 'Weight', sortable: true, width: '120px' },
    { field: 'validityDate', header: 'Valid Until', sortable: true, type: 'date', width: '120px' },
    { field: 'status', header: 'Status', sortable: true, type: 'badge', width: '100px' }
  ];

  actions: TableAction[] = [
    {
      label: 'View',
      icon: 'pi pi-eye',
      command: (row: DeliveryOrder) => this.viewOrder(row),
      severity: 'info'
    },
    {
      label: 'Edit',
      icon: 'pi pi-pencil',
      command: (row: DeliveryOrder) => this.editOrder(row),
      severity: 'secondary',
      visible: (row: DeliveryOrder) => !row.cancelledBy && !row.isBilled
    },
    {
      label: 'Cancel DO',
      icon: 'pi pi-ban',
      command: (row: DeliveryOrder) => this.cancelOrder(row),
      severity: 'warning',
      visible: (row: DeliveryOrder) => !row.cancelledBy && !row.isBilled
    },
    {
      label: 'Delete',
      icon: 'pi pi-trash',
      command: (row: DeliveryOrder) => this.deleteOrder(row),
      severity: 'danger',
      visible: (row: DeliveryOrder) => !!row.cancelledBy
    }
  ];

  constructor(
    private deliveryOrdersFacade: DeliveryOrdersFacade,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.deliveryOrdersFacade.state$.subscribe((state: any) => {
      this.totalRecords = state.total;
    });
  }

  onPageChange(pageRequest: PageRequest): void {
    this.deliveryOrdersFacade.onPageChange(pageRequest);
  }

  onSearch(search: string): void {
    this.deliveryOrdersFacade.onSearch(search);
  }

  onFilterChange(filters: Record<string, any>): void {
    this.deliveryOrdersFacade.onFilterChange(filters);
  }

  viewOrder(order: DeliveryOrder): void {
    this.deliveryOrdersFacade.selectOrder(order);
  }

  editOrder(order: DeliveryOrder): void {
    this.router.navigate(['/delivery-orders/edit', order.id]);
  }

  cancelOrder(order: DeliveryOrder): void {
    if (confirm(`Are you sure you want to cancel DO ${order.doNumber}? This will restore the stock quantity.`)) {
      this.deliveryOrdersFacade.cancelDeliveryOrder({ 
        id: order.id,
        reason: 'Cancelled by user'
      });
    }
  }

  deleteOrder(order: DeliveryOrder): void {
    if (confirm(`Are you sure you want to delete DO ${order.doNumber}?`)) {
      this.deliveryOrdersFacade.deleteDeliveryOrder(order.id);
    }
  }

  closeDrawer(): void {
    this.deliveryOrdersFacade.closeDrawer();
  }

  filterExpiringSoon(): void {
    this.onFilterChange({ expiringSoon: true });
  }

  filterExpired(): void {
    this.onFilterChange({ expired: true });
  }

  filterActive(): void {
    this.onFilterChange({ active: true });
  }

  createNewDO(): void {
    this.router.navigate(['/delivery-orders/create']);
  }

  getDaysUntilExpiry(order: DeliveryOrder): number {
    const today = new Date();
    const validityDate = new Date(order.validityDate);
    const diffTime = validityDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  getExpiryBadge(order: DeliveryOrder): { label: string; severity: 'success' | 'secondary' | 'info' | 'warning' | 'danger' | 'contrast' } {
    if (order.isExpired) {
      return { label: 'Expired', severity: 'danger' };
    }
    
    const daysLeft = this.getDaysUntilExpiry(order);
    if (daysLeft <= 2) {
      return { label: `${daysLeft}d left`, severity: 'danger' };
    } else if (daysLeft <= 5) {
      return { label: `${daysLeft}d left`, severity: 'warning' };
    }
    return { label: 'Active', severity: 'success' };
  }
}
