import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { TableColumn, TableAction, PageRequest } from '../../../../shared/models/table.model';

@Component({
  selector: 'app-companies-list',
  templateUrl: './companies-list.component.html',
  styleUrls: ['./companies-list.component.scss']
})
export class CompaniesListComponent implements OnInit {
  companies$: Observable<any[]> = new Observable();
  loading$: Observable<boolean> = new Observable();
  totalRecords = 0;
  showDialog = false;
  selectedCompany: any = null;

  columns: TableColumn[] = [
    { field: 'name', header: 'Name', sortable: true },
    { field: 'code', header: 'Code', sortable: true },
    { field: 'address', header: 'Address', sortable: true }
  ];

  actions: TableAction[] = [
    { label: 'Edit', icon: 'pi pi-pencil', command: (row: any) => this.editCompany(row), severity: 'info' },
    { label: 'Delete', icon: 'pi pi-trash', command: (row: any) => this.deleteCompany(row), severity: 'danger' }
  ];

  constructor() {}

  ngOnInit(): void {}

  onPageChange(pageRequest: PageRequest): void {}
  onSearch(search: string): void {}
  onFilterChange(filters: Record<string, any>): void {}
  editCompany(company: any): void { this.selectedCompany = company; this.showDialog = true; }
  deleteCompany(company: any): void {}
  createNew(): void { this.selectedCompany = null; this.showDialog = true; }
  closeDialog(): void { this.showDialog = false; }
  saveCompany(company: any): void { this.showDialog = false; }
}
