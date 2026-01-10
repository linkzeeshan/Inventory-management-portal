import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { PageRequest, PageResponse } from '../../../shared/models/table.model';

export interface User {
  id: number;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  phoneNumber?: string;
  department?: string;
  isActive: boolean;
  isLocked: boolean;
  emailConfirmed?: boolean;
  roles: string[];
  role?: string;
  createdOn?: Date;
  lastLogin?: Date;
  lockoutEnd?: Date;
  accessFailedCount?: number;
}

export interface CreateUserDto {
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  department?: string;
  password: string;
  isActive: boolean;
  roles?: string[];
}

export interface UpdateUserDto {
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  department?: string;
  isActive?: boolean;
}

export interface ResetPasswordDto {
  userId: number;
  newPassword: string;
  requirePasswordChange?: boolean;
}

export interface ChangePasswordDto {
  userId: number;
  currentPassword: string;
  newPassword: string;
}

export interface AssignRolesDto {
  userId: number;
  roles: string[];
}

export interface Role {
  id: number;
  name: string;
  normalizedName?: string;
  userCount?: number;
  createdOn?: Date;
}

export interface CreateRoleDto {
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class UsersApiService {
  private baseUrl = environment.apiBaseUrl;
  private usersEndpoint = '/account/users';
  private rolesEndpoint = '/account/roles';

  constructor(private http: HttpClient) {}

  // Users CRUD
  getUsers(pageRequest?: PageRequest, filters?: any): Observable<PageResponse<User>> {
    console.count('UsersApiService.getUsers called');
    console.log('getUsers params:', { pageRequest, filters });
    
    let params = new HttpParams();
    
    if (pageRequest) {
      params = params.set('page', pageRequest.page.toString());
      params = params.set('pageSize', pageRequest.pageSize.toString());
      if (pageRequest.sortField) {
        params = params.set('sortField', pageRequest.sortField);
        params = params.set('sortOrder', pageRequest.sortOrder || 'asc');
      }
    }

    if (filters) {
      Object.keys(filters).forEach(key => {
        if (filters[key] !== null && filters[key] !== undefined) {
          params = params.set(key, filters[key]);
        }
      });
    }

    return this.http.get<PageResponse<User>>(`${this.baseUrl}${this.usersEndpoint}`, { params });
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}${this.usersEndpoint}/${id}`);
  }

  createUser(user: CreateUserDto): Observable<User> {
    return this.http.post<User>(`${this.baseUrl}${this.usersEndpoint}`, user);
  }

  updateUser(id: number, user: UpdateUserDto): Observable<User> {
    return this.http.put<User>(`${this.baseUrl}${this.usersEndpoint}/${id}`, user);
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${this.usersEndpoint}/${id}`);
  }

  // User Status Management
  activateUser(id: number): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}${this.usersEndpoint}/${id}/activate`, {});
  }

  deactivateUser(id: number): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}${this.usersEndpoint}/${id}/deactivate`, {});
  }

  lockUser(id: number): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}${this.usersEndpoint}/${id}/lock`, {});
  }

  unlockUser(id: number): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}${this.usersEndpoint}/${id}/unlock`, {});
  }

  // Password Management
  resetPassword(dto: ResetPasswordDto): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}${this.usersEndpoint}/reset-password`, dto);
  }

  changePassword(dto: ChangePasswordDto): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}${this.usersEndpoint}/change-password`, dto);
  }

  // Role Assignment
  assignRoles(dto: AssignRolesDto): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}${this.usersEndpoint}/${dto.userId}/roles`, { roles: dto.roles });
  }

  getUserRoles(userId: number): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}${this.usersEndpoint}/${userId}/roles`);
  }

  // Roles CRUD
  getRoles(): Observable<Role[]> {
    return this.http.get<Role[]>(`${this.baseUrl}${this.rolesEndpoint}`);
  }

  getRoleById(id: number): Observable<Role> {
    return this.http.get<Role>(`${this.baseUrl}${this.rolesEndpoint}/${id}`);
  }

  createRole(role: CreateRoleDto): Observable<Role> {
    return this.http.post<Role>(`${this.baseUrl}${this.rolesEndpoint}`, role);
  }

  updateRole(id: number, role: CreateRoleDto): Observable<Role> {
    return this.http.put<Role>(`${this.baseUrl}${this.rolesEndpoint}/${id}`, role);
  }

  deleteRole(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${this.rolesEndpoint}/${id}`);
  }

  getUsersByRole(roleId: number): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}${this.rolesEndpoint}/${roleId}/users`);
  }
}
