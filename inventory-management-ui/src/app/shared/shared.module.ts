import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// PrimeNG Modules
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { CalendarModule } from 'primeng/calendar';
import { ChipModule } from 'primeng/chip';
import { SidebarModule } from 'primeng/sidebar';
import { TabViewModule } from 'primeng/tabview';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { SkeletonModule } from 'primeng/skeleton';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { PaginatorModule } from 'primeng/paginator';
import { MenuModule } from 'primeng/menu';
import { AccordionModule } from 'primeng/accordion';
import { FileUploadModule } from 'primeng/fileupload';
import { CheckboxModule } from 'primeng/checkbox';

// Shared Components
import { BoardTableComponent } from './components/board-table/board-table.component';
import { FilterBarComponent } from './components/filter-bar/filter-bar.component';
import { DetailsDrawerComponent } from './components/details-drawer/details-drawer.component';
import { StatusBadgeComponent } from './components/status-badge/status-badge.component';
import { FormLayoutComponent } from './components/form-layout/form-layout.component';
import { EmptyStateComponent } from './components/empty-state/empty-state.component';
import { SkeletonLoaderComponent } from './components/skeleton-loader/skeleton-loader.component';

// Pipes
import { DateFormatPipe } from './pipes/date-format.pipe';
import { CurrencyFormatPipe } from './pipes/currency-format.pipe';
import { StatusLabelPipe } from './pipes/status-label.pipe';

const COMPONENTS = [
  BoardTableComponent,
  FilterBarComponent,
  DetailsDrawerComponent,
  StatusBadgeComponent,
  FormLayoutComponent,
  EmptyStateComponent,
  SkeletonLoaderComponent
];

const PIPES = [
  DateFormatPipe,
  CurrencyFormatPipe,
  StatusLabelPipe
];

const PRIMENG_MODULES = [
  TableModule,
  ButtonModule,
  InputTextModule,
  DropdownModule,
  CalendarModule,
  ChipModule,
  SidebarModule,
  TabViewModule,
  CardModule,
  TagModule,
  TooltipModule,
  SkeletonModule,
  ConfirmDialogModule,
  PaginatorModule,
  MenuModule,
  AccordionModule,
  FileUploadModule,
  CheckboxModule
];

@NgModule({
  declarations: [
    ...COMPONENTS,
    ...PIPES
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    ...PRIMENG_MODULES
  ],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ...COMPONENTS,
    ...PIPES,
    ...PRIMENG_MODULES
  ]
})
export class SharedModule { }
