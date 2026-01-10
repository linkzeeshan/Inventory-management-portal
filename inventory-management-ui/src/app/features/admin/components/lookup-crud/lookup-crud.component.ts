import { Component, Input, OnInit } from '@angular/core';
import { TableColumn, TableAction, PageRequest } from '../../../../shared/models/table.model';

export interface LookupConfig {
  title: string;
  singularName: string;
  fields: LookupField[];
  apiEndpoint?: string;
}

export interface LookupField {
  name: string;
  label: string;
  type: 'text' | 'number' | 'email' | 'textarea' | 'dropdown';
  required?: boolean;
  options?: { label: string; value: any }[];
}

@Component({
  selector: 'app-lookup-crud',
  templateUrl: './lookup-crud.component.html',
  styleUrls: ['./lookup-crud.component.scss']
})
export class LookupCrudComponent implements OnInit {
  @Input() config!: LookupConfig;
  
  items: any[] = [];
  loading = false;
  totalRecords = 0;
  showDialog = false;
  selectedItem: any = null;
  formData: any = {};
  
  columns: TableColumn[] = [];
  actions: TableAction[] = [];

  ngOnInit(): void {
    this.initializeColumns();
    this.initializeActions();
    this.loadItems();
  }

  initializeColumns(): void {
    this.columns = [
      ...this.config.fields.map(field => ({
        field: field.name,
        header: field.label,
        sortable: true
      })),
      {
        field: 'isActive',
        header: 'Status',
        sortable: true,
        type: 'status' as const,
        width: '120px'
      }
    ];
  }

  initializeActions(): void {
    this.actions = [
      {
        label: 'Edit',
        icon: 'pi pi-pencil',
        command: (row: any) => this.editItem(row),
        severity: 'info'
      },
      {
        label: 'Activate',
        icon: 'pi pi-check',
        command: (row: any) => this.toggleStatus(row),
        severity: 'success',
        visible: (row: any) => !row.isActive
      },
      {
        label: 'Deactivate',
        icon: 'pi pi-times',
        command: (row: any) => this.toggleStatus(row),
        severity: 'warning',
        visible: (row: any) => row.isActive
      }
    ];
  }

  loadItems(): void {
    // Load items from API or mock data
    this.loading = true;
    // Simulate API call
    setTimeout(() => {
      this.items = this.getMockData();
      this.totalRecords = this.items.length;
      this.loading = false;
    }, 500);
  }

  getMockData(): any[] {
    // Return mock data based on config
    return [
      { id: 1, name: `Sample ${this.config.singularName} 1`, isActive: true },
      { id: 2, name: `Sample ${this.config.singularName} 2`, isActive: true },
      { id: 3, name: `Sample ${this.config.singularName} 3`, isActive: false }
    ];
  }

  onPageChange(pageRequest: PageRequest): void {
    // Handle pagination
  }

  onSearch(event: any): void {
    const search = (event.target as HTMLInputElement).value;
    // Handle search
  }
  
  getVisibleActions(row: any): TableAction[] {
    return this.actions.filter(action => {
      if (action.visible) {
        return action.visible(row);
      }
      return true;
    });
  }

  onFilterChange(filters: Record<string, any>): void {
    // Handle filters
  }

  createNew(): void {
    this.selectedItem = null;
    this.formData = {};
    this.config.fields.forEach(field => {
      this.formData[field.name] = '';
    });
    this.showDialog = true;
  }

  editItem(item: any): void {
    this.selectedItem = { ...item };
    this.formData = { ...item };
    this.showDialog = true;
  }

  toggleStatus(item: any): void {
    const action = item.isActive ? 'deactivate' : 'activate';
    if (confirm(`Are you sure you want to ${action} this ${this.config.singularName}?`)) {
      item.isActive = !item.isActive;
      // Call API to update status
    }
  }

  closeDialog(): void {
    this.showDialog = false;
    this.selectedItem = null;
    this.formData = {};
  }

  saveItem(): void {
    // Validate required fields
    const missingFields = this.config.fields
      .filter(field => field.required && !this.formData[field.name])
      .map(field => field.label);

    if (missingFields.length > 0) {
      alert(`Please fill in required fields: ${missingFields.join(', ')}`);
      return;
    }

    if (this.selectedItem?.id) {
      // Update existing item
      const index = this.items.findIndex(i => i.id === this.selectedItem.id);
      if (index !== -1) {
        this.items[index] = { ...this.formData, id: this.selectedItem.id };
      }
    } else {
      // Create new item
      this.items.push({
        ...this.formData,
        id: this.items.length + 1,
        isActive: true
      });
    }
    this.closeDialog();
  }

  getStatusSeverity(isActive: boolean): 'success' | 'danger' {
    return isActive ? 'success' : 'danger';
  }

  getStatusLabel(isActive: boolean): string {
    return isActive ? 'Active' : 'Inactive';
  }
}
