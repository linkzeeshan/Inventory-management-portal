import { Component, Input } from '@angular/core';

export type BadgeSeverity = 'success' | 'info' | 'warning' | 'danger' | 'secondary';

export interface StatusConfig {
  label: string;
  severity: BadgeSeverity;
  icon?: string;
}

@Component({
  selector: 'app-status-badge',
  templateUrl: './status-badge.component.html',
  styleUrls: ['./status-badge.component.scss']
})
export class StatusBadgeComponent {
  @Input() status = '';
  @Input() customConfig?: StatusConfig;

  private statusMap: Record<string, StatusConfig> = {
    // Booking Statuses
    'TTPayable': { label: 'TT Payable', severity: 'warning', icon: 'pi pi-clock' },
    'TTPaid': { label: 'TT Paid', severity: 'info', icon: 'pi pi-check' },
    'GateOutCleared': { label: 'Gate Out Cleared', severity: 'success', icon: 'pi pi-check-circle' },
    'StockEntry': { label: 'Stock Entry', severity: 'success', icon: 'pi pi-box' },
    
    // Payment Statuses
    'Paid': { label: 'Paid', severity: 'success', icon: 'pi pi-check-circle' },
    'Unpaid': { label: 'Unpaid', severity: 'danger', icon: 'pi pi-times-circle' },
    'Partial': { label: 'Partial', severity: 'warning', icon: 'pi pi-exclamation-circle' },
    
    // DO Statuses
    'Active': { label: 'Active', severity: 'success', icon: 'pi pi-check' },
    'Expired': { label: 'Expired', severity: 'danger', icon: 'pi pi-times' },
    'Cancelled': { label: 'Cancelled', severity: 'secondary', icon: 'pi pi-ban' },
    
    // Generic Statuses
    'Pending': { label: 'Pending', severity: 'warning', icon: 'pi pi-clock' },
    'InProgress': { label: 'In Progress', severity: 'info', icon: 'pi pi-spin pi-spinner' },
    'Completed': { label: 'Completed', severity: 'success', icon: 'pi pi-check' },
    'Failed': { label: 'Failed', severity: 'danger', icon: 'pi pi-times' },
  };

  get config(): StatusConfig {
    if (this.customConfig) {
      return this.customConfig;
    }
    
    return this.statusMap[this.status] || {
      label: this.status,
      severity: 'secondary'
    };
  }
}
