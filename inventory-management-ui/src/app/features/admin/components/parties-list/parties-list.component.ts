import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { TableColumn, TableAction, PageRequest } from '../../../../shared/models/table.model';

@Component({
  selector: 'app-parties-list',
  templateUrl: './parties-list.component.html',
  styleUrls: ['./parties-list.component.scss']
})
export class PartiesListComponent implements OnInit {
  parties$: Observable<any[]> = new Observable();
  loading$: Observable<boolean> = new Observable();
  totalRecords = 0;
  showDialog = false;
  selectedParty: any = null;

  columns: TableColumn[] = [
    { field: 'name', header: 'Name', sortable: true },
    { field: 'type', header: 'Type', sortable: true },
    { field: 'contactPerson', header: 'Contact', sortable: true }
  ];

  actions: TableAction[] = [
    { label: 'Edit', icon: 'pi pi-pencil', command: (row: any) => this.editParty(row), severity: 'info' },
    { label: 'Delete', icon: 'pi pi-trash', command: (row: any) => this.deleteParty(row), severity: 'danger' }
  ];

  constructor() {}

  ngOnInit(): void {}

  onPageChange(pageRequest: PageRequest): void {}
  onSearch(search: string): void {}
  onFilterChange(filters: Record<string, any>): void {}
  editParty(party: any): void { this.selectedParty = party; this.showDialog = true; }
  deleteParty(party: any): void {}
  createNew(): void { this.selectedParty = null; this.showDialog = true; }
  closeDialog(): void { this.showDialog = false; }
  saveParty(party: any): void { this.showDialog = false; }
}
