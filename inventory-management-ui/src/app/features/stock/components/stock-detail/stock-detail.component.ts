import { Component, Input } from '@angular/core';
import { StockLot } from '../../../../core/services/api/stock-api.service';

@Component({
  selector: 'app-stock-detail',
  templateUrl: './stock-detail.component.html',
  styleUrls: ['./stock-detail.component.scss']
})
export class StockDetailComponent {
  @Input() stockLot: StockLot | null = null;

  get utilizationPercentage(): number {
    if (!this.stockLot || this.stockLot.initialBalance === 0) return 0;
    const used = this.stockLot.quantitySold;
    return Math.round((used / this.stockLot.initialBalance) * 100);
  }

  get availablePercentage(): number {
    if (!this.stockLot || this.stockLot.initialBalance === 0) return 0;
    return Math.round((this.stockLot.inHandQuantity / this.stockLot.initialBalance) * 100);
  }
}
