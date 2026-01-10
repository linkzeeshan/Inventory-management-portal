import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { TableColumn, TableAction, PageRequest } from '../../models/table.model';

@Component({
  selector: 'app-board-table',
  templateUrl: './board-table.component.html',
  styleUrls: ['./board-table.component.scss']
})
export class BoardTableComponent implements OnInit {
  @Input() data: any[] = [];
  @Input() columns: TableColumn[] = [];
  @Input() actions: TableAction[] = [];
  @Input() totalRecords = 0;
  @Input() loading = false;
  @Input() rows = 10;
  @Input() rowsPerPageOptions = [10, 25, 50, 100];
  @Input() selectionMode: 'single' | 'multiple' | null = null;
  @Input() responsive = true;
  @Input() showGridlines = true;
  @Input() lazy = true;

  @Output() pageChange = new EventEmitter<PageRequest>();
  @Output() sortChange = new EventEmitter<PageRequest>();
  @Output() rowSelect = new EventEmitter<any>();
  @Output() rowUnselect = new EventEmitter<any>();

  selectedRows: any[] = [];
  first = 0;
  currentPage = 1;
  sortField?: string;
  sortOrder: 'asc' | 'desc' = 'asc';

  visibleColumns: TableColumn[] = [];
  isMobile = false;

  ngOnInit(): void {
    this.visibleColumns = this.columns.filter(col => !col.hidden);
    this.checkMobile();
    window.addEventListener('resize', () => this.checkMobile());
  }

  checkMobile(): void {
    this.isMobile = window.innerWidth < 768;
  }

  onPageChange(event: any): void {
    this.first = event.first;
    this.currentPage = Math.floor(event.first / event.rows) + 1;
    
    const pageRequest: PageRequest = {
      page: this.currentPage,
      pageSize: event.rows,
      sortField: this.sortField,
      sortOrder: this.sortOrder
    };
    
    this.pageChange.emit(pageRequest);
  }

  onSort(event: any): void {
    this.sortField = event.field;
    this.sortOrder = event.order === 1 ? 'asc' : 'desc';
    
    const pageRequest: PageRequest = {
      page: this.currentPage,
      pageSize: this.rows,
      sortField: this.sortField,
      sortOrder: this.sortOrder
    };
    
    this.sortChange.emit(pageRequest);
  }

  onRowSelect(event: any): void {
    this.rowSelect.emit(event.data);
  }

  onRowUnselect(event: any): void {
    this.rowUnselect.emit(event.data);
  }

  executeAction(action: TableAction, row: any): void {
    if (!action.disabled || !action.disabled(row)) {
      action.command(row);
    }
  }

  isActionVisible(action: TableAction, row: any): boolean {
    return !action.visible || action.visible(row);
  }

  isActionDisabled(action: TableAction, row: any): boolean {
    return action.disabled ? action.disabled(row) : false;
  }

  getColumnValue(row: any, column: TableColumn): any {
    return row[column.field];
  }
}
