import { Component, Input } from '@angular/core';
import { StockActivity } from '../../../../shared/models/stock.model';

@Component({
  selector: 'app-stock-activity',
  templateUrl: './stock-activity.component.html',
  styleUrls: ['./stock-activity.component.scss']
})
export class StockActivityComponent {
  @Input() activities: StockActivity[] | null = [];
  @Input() loading = false;

  getActivityIcon(action: string): string {
    const actionLower = action.toLowerCase();
    if (actionLower.includes('create')) return 'pi-plus-circle';
    if (actionLower.includes('update') || actionLower.includes('edit')) return 'pi-pencil';
    if (actionLower.includes('delete')) return 'pi-trash';
    if (actionLower.includes('adjust')) return 'pi-sliders-h';
    if (actionLower.includes('do') || actionLower.includes('delivery')) return 'pi-truck';
    return 'pi-circle';
  }

  getActivityColor(action: string): string {
    const actionLower = action.toLowerCase();
    if (actionLower.includes('create')) return '#10b981';
    if (actionLower.includes('update') || actionLower.includes('edit')) return '#3b82f6';
    if (actionLower.includes('delete')) return '#ef4444';
    if (actionLower.includes('adjust')) return '#f59e0b';
    if (actionLower.includes('do') || actionLower.includes('delivery')) return '#8b5cf6';
    return '#6b7280';
  }

  formatTimestamp(timestamp: Date): string {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined 
    });
  }
}
