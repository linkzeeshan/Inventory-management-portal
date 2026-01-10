import { Component, Output, EventEmitter, Input } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

export interface FilterChip {
  label: string;
  value: any;
  field: string;
}

@Component({
  selector: 'app-filter-bar',
  templateUrl: './filter-bar.component.html',
  styleUrls: ['./filter-bar.component.scss']
})
export class FilterBarComponent {
  @Input() placeholder = 'Search...';
  @Input() showSavedViews = true;
  @Output() searchChange = new EventEmitter<string>();
  @Output() filterChange = new EventEmitter<Record<string, any>>();
  @Output() clearFilters = new EventEmitter<void>();

  searchText = '';
  activeFilters: FilterChip[] = [];
  private searchSubject = new Subject<string>();

  constructor() {
    this.searchSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(value => {
        this.searchChange.emit(value);
      });
  }

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchText = value;
    this.searchSubject.next(value);
  }

  addFilter(field: string, value: any, label: string): void {
    const existingIndex = this.activeFilters.findIndex(f => f.field === field);
    
    if (existingIndex >= 0) {
      this.activeFilters[existingIndex] = { field, value, label };
    } else {
      this.activeFilters.push({ field, value, label });
    }
    
    this.emitFilters();
  }

  removeFilter(chip: FilterChip): void {
    this.activeFilters = this.activeFilters.filter(f => f !== chip);
    this.emitFilters();
  }

  clearAllFilters(): void {
    this.activeFilters = [];
    this.searchText = '';
    this.clearFilters.emit();
  }

  private emitFilters(): void {
    const filters: Record<string, any> = {};
    this.activeFilters.forEach(chip => {
      filters[chip.field] = chip.value;
    });
    this.filterChange.emit(filters);
  }

  get hasActiveFilters(): boolean {
    return this.activeFilters.length > 0 || this.searchText.length > 0;
  }
}
