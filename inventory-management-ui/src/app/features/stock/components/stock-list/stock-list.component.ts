import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StockFacade } from '../../services/stock.facade';
import { StockLot } from '../../../../core/services/api/stock-api.service';
import { TableColumn, TableAction, PageRequest } from '../../../../shared/models/table.model';

@Component({
  selector: 'app-stock-list',
  templateUrl: './stock-list.component.html',
  styleUrls: ['./stock-list.component.scss']
})
export class StockListComponent implements OnInit {
  stockLots$ = this.stockFacade.lots$;
  loading$ = this.stockFacade.loading$;
  selectedLot$ = this.stockFacade.selectedLot$;
  drawerOpen$ = this.stockFacade.drawerOpen$;
  movements$ = this.stockFacade.stockMovements$;
  activities$ = this.stockFacade.stockActivities$;

  totalRecords = 0;

  columns: TableColumn[] = [
    { field: 'lotNo', header: 'Lot #', sortable: true, width: '120px' },
    { field: 'godownName', header: 'Godown', sortable: true },
    { field: 'itemName', header: 'Item', sortable: true },
    { field: 'initialBalance', header: 'Initial Qty', sortable: true, type: 'number', width: '110px' },
    { field: 'quantitySold', header: 'Sold', sortable: true, type: 'number', width: '90px' },
    { field: 'inHandQuantity', header: 'In Hand', sortable: true, type: 'number', width: '100px' },
    { field: 'entryDate', header: 'Entry Date', sortable: true, type: 'date', width: '120px' }
  ];

  actions: TableAction[] = [
    {
      label: 'View Details',
      icon: 'pi pi-eye',
      command: (row: StockLot) => this.viewLot(row),
      severity: 'info'
    },
    {
      label: 'Edit',
      icon: 'pi pi-pencil',
      command: (row: StockLot) => this.editLot(row),
      severity: 'secondary'
    },
    {
      label: 'Create DO',
      icon: 'pi pi-truck',
      command: (row: StockLot) => this.createDeliveryOrder(row),
      severity: 'success',
      visible: (row: StockLot) => row.inHandQuantity > 0
    },
    {
      label: 'Delete',
      icon: 'pi pi-trash',
      command: (row: StockLot) => this.deleteLot(row),
      severity: 'danger'
    }
  ];

  godownOptions = [
    { label: 'All Godowns', value: null },
    { label: 'Godown A', value: 1 },
    { label: 'Godown B', value: 2 }
  ];

  constructor(
    private stockFacade: StockFacade,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.stockFacade.state$.subscribe((state: any) => {
      this.totalRecords = state.total;
    });
  }

  onPageChange(pageRequest: PageRequest): void {
    this.stockFacade.onPageChange(pageRequest);
  }

  onSearch(search: string): void {
    this.stockFacade.onSearch(search);
  }

  onFilterChange(filters: Record<string, any>): void {
    this.stockFacade.onFilterChange(filters);
  }

  viewLot(lot: StockLot): void {
    this.stockFacade.selectLot(lot);
  }

  createDeliveryOrder(lot: StockLot): void {
    this.stockFacade.navigateToCreateDO(lot);
  }

  editLot(lot: StockLot): void {
    this.router.navigate(['/stock/edit', lot.id]);
  }

  deleteLot(lot: StockLot): void {
    this.stockFacade.deleteStockLot(lot.id);
  }

  createNewLot(): void {
    this.router.navigate(['/stock/create']);
  }

  closeDrawer(): void {
    this.stockFacade.closeDrawer();
  }

  filterInHandOnly(): void {
    this.onFilterChange({ inHandOnly: true });
  }
}
