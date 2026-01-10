# Shared Components Library - Monday.com Style

## 🎨 Design System Components

### 1. BoardTableComponent (Monday-style Table)

#### `shared/components/board-table/board-table.component.ts`
```typescript
import { Component, Input, Output, EventEmitter, TemplateRef } from '@angular/core';

export interface TableColumn {
  field: string;
  header: string;
  sortable?: boolean;
  width?: string;
  type?: 'text' | 'number' | 'date' | 'badge' | 'actions';
  template?: TemplateRef<any>;
}

export interface TableAction {
  icon: string;
  label: string;
  command: (row: any) => void;
  visible?: (row: any) => boolean;
  styleClass?: string;
}

@Component({
  selector: 'app-board-table',
  templateUrl: './board-table.component.html',
  styleUrls: ['./board-table.component.scss']
})
export class BoardTableComponent {
  @Input() data: any[] = [];
  @Input() columns: TableColumn[] = [];
  @Input() actions: TableAction[] = [];
  @Input() loading: boolean = false;
  @Input() totalRecords: number = 0;
  @Input() rows: number = 20;
  @Input() paginator: boolean = true;
  @Input() selectable: boolean = false;
  @Input() mode: 'comfortable' | 'dense' = 'comfortable';
  @Input() emptyMessage: string = 'No records found';
  
  @Output() onRowClick = new EventEmitter<any>();
  @Output() onPage = new EventEmitter<any>();
  @Output() onSort = new EventEmitter<any>();
  @Output() onSelectionChange = new EventEmitter<any[]>();
  
  selectedRows: any[] = [];
  
  handleRowClick(row: any): void {
    this.onRowClick.emit(row);
  }
  
  handlePage(event: any): void {
    this.onPage.emit({
      pageNumber: event.first / event.rows + 1,
      pageSize: event.rows
    });
  }
  
  handleSort(event: any): void {
    this.onSort.emit({
      sortBy: event.field,
      sortOrder: event.order === 1 ? 'asc' : 'desc'
    });
  }
}
```

#### `shared/components/board-table/board-table.component.html`
```html
<div class="board-table" [class.dense]="mode === 'dense'">
  <p-table
    [value]="data"
    [columns]="columns"
    [loading]="loading"
    [paginator]="paginator"
    [rows]="rows"
    [totalRecords]="totalRecords"
    [lazy]="true"
    [rowHover]="true"
    [responsive]="true"
    [selection]="selectedRows"
    (onRowClick)="handleRowClick($event.data)"
    (onLazyLoad)="handlePage($event)"
    (onSort)="handleSort($event)"
    (selectionChange)="onSelectionChange.emit($event)"
    styleClass="p-datatable-gridlines p-datatable-striped"
    responsiveLayout="stack"
    [breakpoint]="'768px'">
    
    <!-- Selection column -->
    <ng-template pTemplate="header" *ngIf="selectable">
      <tr>
        <th style="width: 3rem">
          <p-tableHeaderCheckbox></p-tableHeaderCheckbox>
        </th>
        <th *ngFor="let col of columns" [pSortableColumn]="col.sortable ? col.field : null" [style.width]="col.width">
          {{ col.header }}
          <p-sortIcon *ngIf="col.sortable" [field]="col.field"></p-sortIcon>
        </th>
        <th *ngIf="actions.length > 0" style="width: 120px">Actions</th>
      </tr>
    </ng-template>
    
    <!-- Data rows -->
    <ng-template pTemplate="body" let-row>
      <tr [pSelectableRow]="row" class="table-row">
        <td *ngIf="selectable">
          <p-tableCheckbox [value]="row"></p-tableCheckbox>
        </td>
        
        <td *ngFor="let col of columns" [attr.data-label]="col.header">
          <!-- Custom template -->
          <ng-container *ngIf="col.template">
            <ng-container *ngTemplateOutlet="col.template; context: { $implicit: row }"></ng-container>
          </ng-container>
          
          <!-- Default rendering by type -->
          <ng-container *ngIf="!col.template">
            <span *ngIf="col.type === 'text' || !col.type">{{ row[col.field] }}</span>
            <span *ngIf="col.type === 'number'">{{ row[col.field] | number }}</span>
            <span *ngIf="col.type === 'date'">{{ row[col.field] | date:'medium' }}</span>
            <app-status-badge *ngIf="col.type === 'badge'" [status]="row[col.field]"></app-status-badge>
          </ng-container>
        </td>
        
        <!-- Actions column -->
        <td *ngIf="actions.length > 0" class="actions-cell">
          <div class="action-buttons">
            <button
              *ngFor="let action of actions"
              pButton
              type="button"
              [icon]="action.icon"
              [pTooltip]="action.label"
              [class]="action.styleClass || 'p-button-text p-button-sm'"
              (click)="action.command(row); $event.stopPropagation()"
              [hidden]="action.visible && !action.visible(row)">
            </button>
          </div>
        </td>
      </tr>
    </ng-template>
    
    <!-- Empty state -->
    <ng-template pTemplate="emptymessage">
      <tr>
        <td [attr.colspan]="columns.length + (selectable ? 1 : 0) + (actions.length > 0 ? 1 : 0)">
          <app-empty-state [message]="emptyMessage"></app-empty-state>
        </td>
      </tr>
    </ng-template>
    
    <!-- Loading skeleton -->
    <ng-template pTemplate="loadingbody">
      <tr *ngFor="let i of [1,2,3,4,5]">
        <td *ngFor="let col of columns">
          <p-skeleton></p-skeleton>
        </td>
      </tr>
    </ng-template>
  </p-table>
</div>
```

#### `shared/components/board-table/board-table.component.scss`
```scss
@import 'assets/styles/variables';
@import 'assets/styles/breakpoints';

.board-table {
  background: white;
  border-radius: $radius-lg;
  box-shadow: $shadow-sm;
  overflow: hidden;
  
  ::ng-deep {
    .p-datatable {
      .p-datatable-header {
        background: white;
        border: none;
        padding: $spacing-md;
      }
      
      .p-datatable-thead > tr > th {
        background: $gray-50;
        color: $gray-500;
        font-weight: 600;
        font-size: $font-size-sm;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        border: none;
        border-bottom: 2px solid $gray-200;
        padding: $spacing-md;
      }
      
      .p-datatable-tbody > tr {
        transition: all 0.2s ease;
        cursor: pointer;
        
        &:hover {
          background: $gray-50;
        }
        
        > td {
          border: none;
          border-bottom: 1px solid $gray-100;
          padding: $spacing-md;
          font-size: $font-size-sm;
        }
      }
    }
    
    // Mobile responsive
    @include mobile {
      .p-datatable-tbody > tr > td {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: $spacing-sm $spacing-md;
        
        &::before {
          content: attr(data-label);
          font-weight: 600;
          color: $gray-400;
          font-size: $font-size-xs;
          text-transform: uppercase;
        }
      }
    }
  }
  
  &.dense {
    ::ng-deep {
      .p-datatable-tbody > tr > td {
        padding: $spacing-sm $spacing-md;
      }
    }
  }
}

.action-buttons {
  display: flex;
  gap: $spacing-xs;
  justify-content: flex-end;
}
```

---

### 2. FilterBarComponent

#### `shared/components/filter-bar/filter-bar.component.ts`
```typescript
import { Component, Input, Output, EventEmitter } from '@angular/core';

export interface FilterChip {
  field: string;
  label: string;
  value: any;
  displayValue?: string;
}

export interface SavedView {
  id: string;
  name: string;
  filters: any;
  icon?: string;
}

@Component({
  selector: 'app-filter-bar',
  templateUrl: './filter-bar.component.html',
  styleUrls: ['./filter-bar.component.scss']
})
export class FilterBarComponent {
  @Input() placeholder: string = 'Search...';
  @Input() filters: FilterChip[] = [];
  @Input() savedViews: SavedView[] = [];
  @Input() activeView?: string;
  
  @Output() onSearch = new EventEmitter<string>();
  @Output() onFilterRemove = new EventEmitter<FilterChip>();
  @Output() onClearAll = new EventEmitter<void>();
  @Output() onViewSelect = new EventEmitter<SavedView>();
  
  searchTerm: string = '';
  
  handleSearch(): void {
    this.onSearch.emit(this.searchTerm);
  }
  
  removeFilter(filter: FilterChip): void {
    this.onFilterRemove.emit(filter);
  }
  
  clearAll(): void {
    this.searchTerm = '';
    this.onClearAll.emit();
  }
  
  selectView(view: SavedView): void {
    this.onViewSelect.emit(view);
  }
}
```

#### `shared/components/filter-bar/filter-bar.component.html`
```html
<div class="filter-bar">
  <!-- Saved views -->
  <div class="saved-views" *ngIf="savedViews.length > 0">
    <button
      *ngFor="let view of savedViews"
      pButton
      type="button"
      [label]="view.name"
      [icon]="view.icon || 'pi pi-filter'"
      [class.p-button-outlined]="activeView !== view.id"
      class="p-button-sm view-button"
      (click)="selectView(view)">
    </button>
  </div>
  
  <!-- Search and filters -->
  <div class="search-filters">
    <!-- Search box -->
    <span class="p-input-icon-left search-box">
      <i class="pi pi-search"></i>
      <input
        type="text"
        pInputText
        [(ngModel)]="searchTerm"
        [placeholder]="placeholder"
        (keyup.enter)="handleSearch()"
        class="search-input" />
    </span>
    
    <!-- Filter chips -->
    <div class="filter-chips" *ngIf="filters.length > 0">
      <p-chip
        *ngFor="let filter of filters"
        [label]="filter.displayValue || filter.value"
        [removable]="true"
        (onRemove)="removeFilter(filter)"
        styleClass="filter-chip">
      </p-chip>
      
      <button
        pButton
        type="button"
        label="Clear all"
        icon="pi pi-times"
        class="p-button-text p-button-sm clear-button"
        (click)="clearAll()">
      </button>
    </div>
  </div>
</div>
```

#### `shared/components/filter-bar/filter-bar.component.scss`
```scss
@import 'assets/styles/variables';
@import 'assets/styles/breakpoints';

.filter-bar {
  background: white;
  padding: $spacing-md;
  border-radius: $radius-lg;
  box-shadow: $shadow-sm;
  margin-bottom: $spacing-md;
  
  .saved-views {
    display: flex;
    gap: $spacing-sm;
    margin-bottom: $spacing-md;
    flex-wrap: wrap;
    
    .view-button {
      border-radius: $radius-full;
    }
  }
  
  .search-filters {
    display: flex;
    flex-direction: column;
    gap: $spacing-md;
  }
  
  .search-box {
    flex: 1;
    min-width: 300px;
    
    .search-input {
      width: 100%;
      border-radius: $radius-full;
      padding: $spacing-sm $spacing-md $spacing-sm 40px;
    }
  }
  
  .filter-chips {
    display: flex;
    gap: $spacing-sm;
    flex-wrap: wrap;
    align-items: center;
    
    ::ng-deep .filter-chip {
      background: $gray-100;
      color: $gray-500;
      border-radius: $radius-full;
      
      .p-chip-remove-icon {
        color: $gray-400;
        
        &:hover {
          color: $danger-color;
        }
      }
    }
    
    .clear-button {
      color: $danger-color;
    }
  }
  
  @include mobile {
    .search-box {
      min-width: 100%;
    }
    
    .saved-views {
      overflow-x: auto;
      flex-wrap: nowrap;
      -webkit-overflow-scrolling: touch;
    }
  }
}
```

---

### 3. DetailsDrawerComponent

#### `shared/components/details-drawer/details-drawer.component.ts`
```typescript
import { Component, Input, Output, EventEmitter, TemplateRef } from '@angular/core';

export interface DrawerTab {
  id: string;
  label: string;
  icon?: string;
  template: TemplateRef<any>;
}

@Component({
  selector: 'app-details-drawer',
  templateUrl: './details-drawer.component.html',
  styleUrls: ['./details-drawer.component.scss']
})
export class DetailsDrawerComponent {
  @Input() visible: boolean = false;
  @Input() title: string = 'Details';
  @Input() tabs: DrawerTab[] = [];
  @Input() data: any;
  @Input() loading: boolean = false;
  
  @Output() onClose = new EventEmitter<void>();
  @Output() onTabChange = new EventEmitter<string>();
  
  activeTab: string = '';
  
  ngOnChanges(): void {
    if (this.tabs.length > 0 && !this.activeTab) {
      this.activeTab = this.tabs[0].id;
    }
  }
  
  close(): void {
    this.onClose.emit();
  }
  
  selectTab(tabId: string): void {
    this.activeTab = tabId;
    this.onTabChange.emit(tabId);
  }
}
```

#### `shared/components/details-drawer/details-drawer.component.html`
```html
<p-sidebar
  [(visible)]="visible"
  position="right"
  [style]="{ width: '600px' }"
  [modal]="true"
  [dismissible]="true"
  (onHide)="close()"
  styleClass="details-drawer">
  
  <!-- Header -->
  <ng-template pTemplate="header">
    <div class="drawer-header">
      <h3 class="drawer-title">{{ title }}</h3>
      <button
        pButton
        type="button"
        icon="pi pi-times"
        class="p-button-text p-button-rounded"
        (click)="close()">
      </button>
    </div>
  </ng-template>
  
  <!-- Content -->
  <div class="drawer-content">
    <!-- Tabs -->
    <div class="drawer-tabs" *ngIf="tabs.length > 1">
      <button
        *ngFor="let tab of tabs"
        pButton
        type="button"
        [label]="tab.label"
        [icon]="tab.icon"
        [class.active]="activeTab === tab.id"
        class="p-button-text tab-button"
        (click)="selectTab(tab.id)">
      </button>
    </div>
    
    <!-- Tab content -->
    <div class="tab-content">
      <ng-container *ngIf="loading">
        <app-loading-skeleton></app-loading-skeleton>
      </ng-container>
      
      <ng-container *ngIf="!loading">
        <ng-container *ngFor="let tab of tabs">
          <div *ngIf="activeTab === tab.id" class="tab-panel">
            <ng-container *ngTemplateOutlet="tab.template; context: { $implicit: data }"></ng-container>
          </div>
        </ng-container>
      </ng-container>
    </div>
  </div>
</p-sidebar>
```

#### `shared/components/details-drawer/details-drawer.component.scss`
```scss
@import 'assets/styles/variables';
@import 'assets/styles/breakpoints';

::ng-deep .details-drawer {
  .p-sidebar-content {
    padding: 0;
  }
  
  @include mobile {
    width: 100% !important;
    max-width: 100% !important;
  }
}

.drawer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: $spacing-lg;
  border-bottom: 1px solid $gray-200;
  
  .drawer-title {
    font-size: $font-size-xl;
    font-weight: 600;
    color: $gray-500;
    margin: 0;
  }
}

.drawer-content {
  height: calc(100vh - 80px);
  display: flex;
  flex-direction: column;
}

.drawer-tabs {
  display: flex;
  gap: $spacing-sm;
  padding: $spacing-md $spacing-lg 0;
  border-bottom: 1px solid $gray-200;
  
  .tab-button {
    color: $gray-400;
    border-bottom: 2px solid transparent;
    border-radius: 0;
    
    &.active {
      color: $primary-color;
      border-bottom-color: $primary-color;
    }
    
    &:hover {
      background: transparent;
      color: $primary-color;
    }
  }
}

.tab-content {
  flex: 1;
  overflow-y: auto;
  padding: $spacing-lg;
}

.tab-panel {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

---

### 4. StatusBadgeComponent

#### `shared/components/status-badge/status-badge.component.ts`
```typescript
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  templateUrl: './status-badge.component.html',
  styleUrls: ['./status-badge.component.scss']
})
export class StatusBadgeComponent {
  @Input() status: string = '';
  @Input() size: 'small' | 'medium' | 'large' = 'medium';
  
  get statusClass(): string {
    return `status-${this.status.toLowerCase().replace(/\s+/g, '-')}`;
  }
  
  get statusLabel(): string {
    return this.status.replace(/([A-Z])/g, ' $1').trim();
  }
}
```

#### `shared/components/status-badge/status-badge.component.html`
```html
<span class="status-badge" [class]="statusClass" [class.small]="size === 'small'" [class.large]="size === 'large'">
  <span class="status-dot"></span>
  <span class="status-label">{{ statusLabel }}</span>
</span>
```

#### `shared/components/status-badge/status-badge.component.scss`
```scss
@import 'assets/styles/variables';

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: $radius-full;
  font-size: $font-size-sm;
  font-weight: 500;
  white-space: nowrap;
  
  &.small {
    padding: 2px 8px;
    font-size: $font-size-xs;
    
    .status-dot {
      width: 6px;
      height: 6px;
    }
  }
  
  &.large {
    padding: 6px 16px;
    font-size: $font-size-base;
    
    .status-dot {
      width: 10px;
      height: 10px;
    }
  }
  
  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
  
  // Status colors
  &.status-pending {
    background: rgba(253, 171, 61, 0.1);
    color: #d97706;
    .status-dot { background: #d97706; }
  }
  
  &.status-confirmed,
  &.status-active {
    background: rgba(0, 200, 117, 0.1);
    color: #059669;
    .status-dot { background: #059669; }
  }
  
  &.status-in-transit,
  &.status-in-progress {
    background: rgba(87, 155, 252, 0.1);
    color: #2563eb;
    .status-dot { background: #2563eb; }
  }
  
  &.status-completed,
  &.status-paid {
    background: rgba(0, 200, 117, 0.1);
    color: #059669;
    .status-dot { background: #059669; }
  }
  
  &.status-cancelled {
    background: rgba(228, 66, 88, 0.1);
    color: #dc2626;
    .status-dot { background: #dc2626; }
  }
  
  &.status-overdue {
    background: rgba(228, 66, 88, 0.1);
    color: #dc2626;
    .status-dot { background: #dc2626; }
  }
  
  &.status-draft {
    background: rgba(150, 153, 166, 0.1);
    color: #6b7280;
    .status-dot { background: #6b7280; }
  }
}
```

---

## 📝 Continue with remaining components?

I can create:
5. KPI Card Component
6. Empty State Component
7. Loading Skeleton Component
8. Form Section Component
9. Confirm Dialog Component

Would you like me to continue with these components and then move on to the feature module implementations?
