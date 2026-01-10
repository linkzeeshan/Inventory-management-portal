import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { TableColumn, TableAction, PageRequest } from '../../../../shared/models/table.model';

@Component({
  selector: 'app-items-list',
  templateUrl: './items-list.component.html',
  styleUrls: ['./items-list.component.scss']
})
export class ItemsListComponent implements OnInit {
  items$: Observable<any[]> = new Observable();
  loading$: Observable<boolean> = new Observable();
  totalRecords = 0;
  showDialog = false;
  selectedItem: any = null;

  columns: TableColumn[] = [
    { field: 'name', header: 'Name', sortable: true },
    { field: 'code', header: 'Code', sortable: true },
    { field: 'category', header: 'Category', sortable: true },
    { field: 'unit', header: 'Unit', sortable: true }
  ];

  actions: TableAction[] = [
    { label: 'Edit', icon: 'pi pi-pencil', command: (row: any) => this.editItem(row), severity: 'info' },
    { label: 'Delete', icon: 'pi pi-trash', command: (row: any) => this.deleteItem(row), severity: 'danger' }
  ];

  constructor() {}

  ngOnInit(): void {}

  onPageChange(pageRequest: PageRequest): void {}
  onSearch(search: string): void {}
  onFilterChange(filters: Record<string, any>): void {}
  editItem(item: any): void { this.selectedItem = item; this.showDialog = true; }
  deleteItem(item: any): void {}
  createNew(): void { this.selectedItem = null; this.showDialog = true; }
  closeDialog(): void { this.showDialog = false; }
  saveItem(item: any): void { this.showDialog = false; }
}
