import { Component, Input } from '@angular/core';
import { StockMovement, StockMovementType } from '../../../../shared/models/stock.model';

@Component({
  selector: 'app-stock-movements',
  templateUrl: './stock-movements.component.html',
  styleUrls: ['./stock-movements.component.scss']
})
export class StockMovementsComponent {
  @Input() movements: StockMovement[] | null = [];
  @Input() loading = false;

  getMovementIcon(type: string): string {
    switch (type) {
      case StockMovementType.DODeduction:
      case 'DO_DEDUCTION': return 'pi-minus-circle';
      case StockMovementType.DOCancel:
      case 'DO_CANCEL': return 'pi-undo';
      case StockMovementType.Adjustment:
      case 'ADJUSTMENT': return 'pi-pencil';
      case StockMovementType.Return:
      case 'RETURN': return 'pi-replay';
      case StockMovementType.Initial:
      case 'INITIAL': return 'pi-plus-circle';
      default: return 'pi-circle';
    }
  }

  getMovementClass(type: string): string {
    switch (type) {
      case StockMovementType.DODeduction:
      case 'DO_DEDUCTION': return 'movement-deduction';
      case StockMovementType.DOCancel:
      case 'DO_CANCEL': return 'movement-cancel';
      case StockMovementType.Adjustment:
      case 'ADJUSTMENT': return 'movement-adjustment';
      case StockMovementType.Return:
      case 'RETURN': return 'movement-return';
      case StockMovementType.Initial:
      case 'INITIAL': return 'movement-initial';
      default: return '';
    }
  }

  getMovementLabel(type: string): string {
    switch (type) {
      case StockMovementType.DODeduction:
      case 'DO_DEDUCTION': return 'DO Deduction';
      case StockMovementType.DOCancel:
      case 'DO_CANCEL': return 'DO Cancel';
      case StockMovementType.Adjustment:
      case 'ADJUSTMENT': return 'Adjustment';
      case StockMovementType.Return:
      case 'RETURN': return 'Return';
      case StockMovementType.Initial:
      case 'INITIAL': return 'Initial Stock';
      default: return type;
    }
  }

  getMovementColor(type: string): string {
    switch (type) {
      case StockMovementType.DODeduction:
      case 'DO_DEDUCTION': return '#ef4444';
      case StockMovementType.DOCancel:
      case 'DO_CANCEL': return '#f59e0b';
      case StockMovementType.Adjustment:
      case 'ADJUSTMENT': return '#3b82f6';
      case StockMovementType.Return:
      case 'RETURN': return '#10b981';
      case StockMovementType.Initial:
      case 'INITIAL': return '#6366f1';
      default: return '#6b7280';
    }
  }
}
