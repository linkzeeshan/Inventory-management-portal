import { Component, Input } from '@angular/core';
import { DeliveryOrder } from '../../../../core/services/api/delivery-orders-api.service';

@Component({
  selector: 'app-delivery-order-detail',
  templateUrl: './delivery-order-detail.component.html',
  styleUrls: ['./delivery-order-detail.component.scss']
})
export class DeliveryOrderDetailComponent {
  @Input() deliveryOrder: DeliveryOrder | null = null;

  getDaysUntilExpiry(): number {
    if (!this.deliveryOrder) return 0;
    const today = new Date();
    const validityDate = new Date(this.deliveryOrder.validityDate);
    const diffTime = validityDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  getExpiryStatus(): { label: string; class: string; icon: string } {
    if (!this.deliveryOrder) {
      return { label: '', class: '', icon: '' };
    }

    if (this.deliveryOrder.isExpired) {
      return { 
        label: 'Expired', 
        class: 'status-expired', 
        icon: 'pi-times-circle' 
      };
    }

    const daysLeft = this.getDaysUntilExpiry();
    if (daysLeft <= 2) {
      return { 
        label: `Expires in ${daysLeft} days - Urgent!`, 
        class: 'status-critical', 
        icon: 'pi-exclamation-triangle' 
      };
    } else if (daysLeft <= 5) {
      return { 
        label: `Expires in ${daysLeft} days`, 
        class: 'status-warning', 
        icon: 'pi-exclamation-circle' 
      };
    }
    return { 
      label: `Valid for ${daysLeft} more days`, 
      class: 'status-active', 
      icon: 'pi-check-circle' 
    };
  }
}
