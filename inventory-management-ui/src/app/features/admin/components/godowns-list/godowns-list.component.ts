import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { TableColumn, TableAction, PageRequest } from '../../../../shared/models/table.model';

@Component({
  selector: 'app-godowns-list',
  templateUrl: './godowns-list.component.html',
  styleUrls: ['./godowns-list.component.scss']
})
export class GodownsListComponent implements OnInit {
  godowns$: Observable<any[]> = new Observable();
  loading$: Observable<boolean> = new Observable();
  totalRecords = 0;
  showDialog = false;
  selectedGodown: any = null;

  columns: TableColumn[] = [
    { field: 'name', header: 'Name', sortable: true },
    { field: 'code', header: 'Code', sortable: true },
    { field: 'location', header: 'Location', sortable: true }
  ];

  actions: TableAction[] = [
    { label: 'Edit', icon: 'pi pi-pencil', command: (row: any) => this.editGodown(row), severity: 'info' },
    { label: 'Delete', icon: 'pi pi-trash', command: (row: any) => this.deleteGodown(row), severity: 'danger' }
  ];

  constructor() {}

  ngOnInit(): void {}

  onPageChange(pageRequest: PageRequest): void {}
  onSearch(search: string): void {}
  onFilterChange(filters: Record<string, any>): void {}
  editGodown(godown: any): void { this.selectedGodown = godown; this.showDialog = true; }
  deleteGodown(godown: any): void {}
  createNew(): void { this.selectedGodown = null; this.showDialog = true; }
  closeDialog(): void { this.showDialog = false; }
  saveGodown(godown: any): void { this.showDialog = false; }
}
