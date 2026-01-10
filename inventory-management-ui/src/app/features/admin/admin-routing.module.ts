import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { UsersListComponent } from './components/users-list/users-list.component';
import { CompaniesListComponent } from './components/companies-list/companies-list.component';
import { PartiesListComponent } from './components/parties-list/parties-list.component';
import { ItemsListComponent } from './components/items-list/items-list.component';
import { GodownsListComponent } from './components/godowns-list/godowns-list.component';
import { UserFormComponent } from './components/user-form/user-form.component';
import { RolesListComponent } from './components/roles-list/roles-list.component';

const routes: Routes = [
  {
    path: '',
    component: AdminDashboardComponent
  },
  {
    path: 'users',
    component: UsersListComponent
  },
  {
    path: 'users/create',
    component: UserFormComponent
  },
  {
    path: 'users/edit/:id',
    component: UserFormComponent
  },
  {
    path: 'roles',
    component: RolesListComponent
  },
  {
    path: 'companies',
    component: CompaniesListComponent
  },
  {
    path: 'parties',
    component: PartiesListComponent
  },
  {
    path: 'items',
    component: ItemsListComponent
  },
  {
    path: 'godowns',
    component: GodownsListComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
