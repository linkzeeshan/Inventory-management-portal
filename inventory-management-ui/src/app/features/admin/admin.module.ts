import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminRoutingModule } from './admin-routing.module';
import { SharedModule } from '../../shared/shared.module';

import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { UsersListComponent } from './components/users-list/users-list.component';
import { UserFormComponent } from './components/user-form/user-form.component';
import { CompaniesListComponent } from './components/companies-list/companies-list.component';
import { CompanyFormComponent } from './components/company-form/company-form.component';
import { PartiesListComponent } from './components/parties-list/parties-list.component';
import { PartyFormComponent } from './components/party-form/party-form.component';
import { ItemsListComponent } from './components/items-list/items-list.component';
import { ItemFormComponent } from './components/item-form/item-form.component';
import { GodownsListComponent } from './components/godowns-list/godowns-list.component';
import { GodownFormComponent } from './components/godown-form/godown-form.component';
import { LookupCrudComponent } from './components/lookup-crud/lookup-crud.component';
import { BuyersListComponent } from './components/buyers-list/buyers-list.component';
import { BrokersListComponent } from './components/brokers-list/brokers-list.component';
import { ShippingLinesListComponent } from './components/shipping-lines-list/shipping-lines-list.component';
import { CountriesListComponent } from './components/countries-list/countries-list.component';
import { AgentsListComponent } from './components/agents-list/agents-list.component';
import { BanksListComponent } from './components/banks-list/banks-list.component';
import { PackingTypesListComponent } from './components/packing-types-list/packing-types-list.component';
import { UserStatusBadgeComponent } from './components/user-status-badge/user-status-badge.component';
import { RoleChipsComponent } from './components/role-chips/role-chips.component';
import { RolesListComponent } from './components/roles-list/roles-list.component';

import { DialogModule } from 'primeng/dialog';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { CheckboxModule } from 'primeng/checkbox';
import { MultiSelectModule } from 'primeng/multiselect';
import { MenuModule } from 'primeng/menu';
import { SidebarModule } from 'primeng/sidebar';
import { TabViewModule } from 'primeng/tabview';
import { ChipModule } from 'primeng/chip';
import { TooltipModule } from 'primeng/tooltip';
import { InputSwitchModule } from 'primeng/inputswitch';

@NgModule({
  declarations: [
    AdminDashboardComponent,
    UsersListComponent,
    UserFormComponent,
    CompaniesListComponent,
    CompanyFormComponent,
    PartiesListComponent,
    PartyFormComponent,
    ItemsListComponent,
    ItemFormComponent,
    GodownsListComponent,
    GodownFormComponent,
    LookupCrudComponent,
    BuyersListComponent,
    BrokersListComponent,
    ShippingLinesListComponent,
    CountriesListComponent,
    AgentsListComponent,
    BanksListComponent,
    PackingTypesListComponent,
    UserStatusBadgeComponent,
    RoleChipsComponent,
    RolesListComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    SharedModule,
    DialogModule,
    InputTextareaModule,
    CheckboxModule,
    MultiSelectModule,
    MenuModule,
    SidebarModule,
    TabViewModule,
    ChipModule,
    TooltipModule,
    InputSwitchModule
  ]
})
export class AdminModule { }
