import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statusLabel'
})
export class StatusLabelPipe implements PipeTransform {
  private statusLabels: Record<string, string> = {
    'TTPayable': 'TT Payable',
    'TTPaid': 'TT Paid',
    'GateOutCleared': 'Gate Out Cleared',
    'StockEntry': 'Stock Entry',
    'Paid': 'Paid',
    'Unpaid': 'Unpaid',
    'Partial': 'Partial',
    'Active': 'Active',
    'Expired': 'Expired',
    'Cancelled': 'Cancelled',
    'Pending': 'Pending',
    'InProgress': 'In Progress',
    'Completed': 'Completed',
    'Failed': 'Failed'
  };

  transform(value: string): string {
    return this.statusLabels[value] || value;
  }
}
