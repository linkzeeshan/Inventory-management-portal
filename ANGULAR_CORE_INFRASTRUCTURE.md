# Core Infrastructure - Complete Implementation

## 🏗️ Core Services, Guards, Interceptors & Layout

---

## 1. Auth Service

### `core/services/auth.service.ts`
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import jwtDecode from 'jwt-decode';

export interface User {
  id: number;
  username: string;
  email: string;
  fullName: string;
  role: UserRole;
  department?: string;
  isActive: boolean;
}

export enum UserRole {
  Admin = 'Admin',
  Operations = 'Operations',
  Finance = 'Finance',
  Viewer = 'Viewer'
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
  expiresAt: string;
}

export interface JwtPayload {
  nameid: string;
  unique_name: string;
  email: string;
  role: string;
  exp: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.loadUserFromStorage();
  }

  private loadUserFromStorage(): void {
    const token = this.getToken();
    if (token && this.isTokenValid(token)) {
      const user = this.getUserFromToken(token);
      this.currentUserSubject.next(user);
    }
  }

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${environment.apiBaseUrl}/account/login`, { username, password })
      .pipe(
        tap(response => {
          localStorage.setItem(environment.tokenKey, response.token);
          localStorage.setItem(environment.userKey, JSON.stringify(response.user));
          this.currentUserSubject.next(response.user);
        })
      );
  }

  logout(): void {
    localStorage.removeItem(environment.tokenKey);
    localStorage.removeItem(environment.userKey);
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(environment.tokenKey);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    return token !== null && this.isTokenValid(token);
  }

  private isTokenValid(token: string): boolean {
    try {
      const decoded = jwtDecode<JwtPayload>(token);
      const expirationDate = new Date(decoded.exp * 1000);
      return expirationDate > new Date();
    } catch {
      return false;
    }
  }

  private getUserFromToken(token: string): User | null {
    try {
      const decoded = jwtDecode<JwtPayload>(token);
      return {
        id: parseInt(decoded.nameid),
        username: decoded.unique_name,
        email: decoded.email,
        fullName: decoded.unique_name,
        role: decoded.role as UserRole,
        isActive: true
      };
    } catch {
      return null;
    }
  }

  hasRole(role: UserRole): boolean {
    const user = this.getCurrentUser();
    return user?.role === role;
  }

  hasAnyRole(roles: UserRole[]): boolean {
    const user = this.getCurrentUser();
    return user ? roles.includes(user.role) : false;
  }
}
```

---

## 2. Session Service

### `core/services/session.service.ts`
```typescript
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface SessionState {
  lastActivity: Date;
  isIdle: boolean;
  warningShown: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class SessionService {
  private readonly IDLE_TIMEOUT = 15 * 60 * 1000; // 15 minutes
  private readonly WARNING_TIMEOUT = 13 * 60 * 1000; // 13 minutes
  
  private sessionState = new BehaviorSubject<SessionState>({
    lastActivity: new Date(),
    isIdle: false,
    warningShown: false
  });
  
  public sessionState$ = this.sessionState.asObservable();
  
  private idleTimer: any;
  private warningTimer: any;

  constructor() {
    this.initActivityTracking();
  }

  private initActivityTracking(): void {
    // Track user activity
    ['mousedown', 'keydown', 'scroll', 'touchstart'].forEach(event => {
      document.addEventListener(event, () => this.resetTimers(), true);
    });
    
    this.resetTimers();
  }

  private resetTimers(): void {
    this.clearTimers();
    
    this.sessionState.next({
      lastActivity: new Date(),
      isIdle: false,
      warningShown: false
    });
    
    // Set warning timer
    this.warningTimer = setTimeout(() => {
      this.sessionState.next({
        ...this.sessionState.value,
        warningShown: true
      });
    }, this.WARNING_TIMEOUT);
    
    // Set idle timer
    this.idleTimer = setTimeout(() => {
      this.sessionState.next({
        ...this.sessionState.value,
        isIdle: true
      });
    }, this.IDLE_TIMEOUT);
  }

  private clearTimers(): void {
    if (this.idleTimer) clearTimeout(this.idleTimer);
    if (this.warningTimer) clearTimeout(this.warningTimer);
  }

  extendSession(): void {
    this.resetTimers();
  }

  destroy(): void {
    this.clearTimers();
  }
}
```

---

## 3. Permissions Service

### `core/services/permissions.service.ts`
```typescript
import { Injectable } from '@angular/core';
import { AuthService, UserRole } from './auth.service';

export interface Permission {
  module: string;
  action: 'view' | 'create' | 'edit' | 'delete' | 'export';
}

@Injectable({
  providedIn: 'root'
})
export class PermissionsService {
  private permissionMatrix: Record<UserRole, Permission[]> = {
    [UserRole.Admin]: [
      // Full access to everything
      { module: '*', action: 'view' },
      { module: '*', action: 'create' },
      { module: '*', action: 'edit' },
      { module: '*', action: 'delete' },
      { module: '*', action: 'export' }
    ],
    [UserRole.Operations]: [
      // Bookings
      { module: 'bookings', action: 'view' },
      { module: 'bookings', action: 'create' },
      { module: 'bookings', action: 'edit' },
      { module: 'bookings', action: 'export' },
      // Stock
      { module: 'stock', action: 'view' },
      { module: 'stock', action: 'create' },
      { module: 'stock', action: 'edit' },
      { module: 'stock', action: 'export' },
      // Delivery Orders
      { module: 'delivery-orders', action: 'view' },
      { module: 'delivery-orders', action: 'create' },
      { module: 'delivery-orders', action: 'edit' },
      { module: 'delivery-orders', action: 'export' },
      // Invoices (view only)
      { module: 'invoices', action: 'view' },
      // Master Data (view only)
      { module: 'master-data', action: 'view' }
    ],
    [UserRole.Finance]: [
      // Invoices (full access)
      { module: 'invoices', action: 'view' },
      { module: 'invoices', action: 'create' },
      { module: 'invoices', action: 'edit' },
      { module: 'invoices', action: 'delete' },
      { module: 'invoices', action: 'export' },
      // Delivery Orders (view only)
      { module: 'delivery-orders', action: 'view' },
      { module: 'delivery-orders', action: 'export' },
      // Bookings (view only)
      { module: 'bookings', action: 'view' },
      { module: 'bookings', action: 'export' },
      // Stock (view only)
      { module: 'stock', action: 'view' },
      { module: 'stock', action: 'export' }
    ],
    [UserRole.Viewer]: [
      // View only access to everything
      { module: 'bookings', action: 'view' },
      { module: 'stock', action: 'view' },
      { module: 'delivery-orders', action: 'view' },
      { module: 'invoices', action: 'view' },
      { module: 'master-data', action: 'view' }
    ]
  };

  constructor(private authService: AuthService) {}

  hasPermission(module: string, action: Permission['action']): boolean {
    const user = this.authService.getCurrentUser();
    if (!user) return false;

    const permissions = this.permissionMatrix[user.role];
    
    // Check for wildcard permission (Admin)
    const hasWildcard = permissions.some(p => p.module === '*' && p.action === action);
    if (hasWildcard) return true;

    // Check for specific permission
    return permissions.some(p => p.module === module && p.action === action);
  }

  canView(module: string): boolean {
    return this.hasPermission(module, 'view');
  }

  canCreate(module: string): boolean {
    return this.hasPermission(module, 'create');
  }

  canEdit(module: string): boolean {
    return this.hasPermission(module, 'edit');
  }

  canDelete(module: string): boolean {
    return this.hasPermission(module, 'delete');
  }

  canExport(module: string): boolean {
    return this.hasPermission(module, 'export');
  }

  getModulePermissions(module: string): Permission['action'][] {
    const user = this.authService.getCurrentUser();
    if (!user) return [];

    const permissions = this.permissionMatrix[user.role];
    
    // Check for wildcard
    const wildcardPermissions = permissions.filter(p => p.module === '*');
    if (wildcardPermissions.length > 0) {
      return wildcardPermissions.map(p => p.action);
    }

    // Get specific permissions
    return permissions
      .filter(p => p.module === module)
      .map(p => p.action);
  }
}
```

---

## 4. Notification Service

### `core/services/notification.service.ts`
```typescript
import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  constructor(private messageService: MessageService) {}

  success(message: string, title: string = 'Success'): void {
    this.messageService.add({
      severity: 'success',
      summary: title,
      detail: message,
      life: 3000
    });
  }

  error(message: string, title: string = 'Error'): void {
    this.messageService.add({
      severity: 'error',
      summary: title,
      detail: message,
      life: 5000
    });
  }

  warning(message: string, title: string = 'Warning'): void {
    this.messageService.add({
      severity: 'warn',
      summary: title,
      detail: message,
      life: 4000
    });
  }

  info(message: string, title: string = 'Info'): void {
    this.messageService.add({
      severity: 'info',
      summary: title,
      detail: message,
      life: 3000
    });
  }

  clear(): void {
    this.messageService.clear();
  }

  // Specific business notifications
  recordCreated(entityName: string): void {
    this.success(`${entityName} created successfully`);
  }

  recordUpdated(entityName: string): void {
    this.success(`${entityName} updated successfully`);
  }

  recordDeleted(entityName: string): void {
    this.success(`${entityName} deleted successfully`);
  }

  operationFailed(operation: string): void {
    this.error(`Failed to ${operation}. Please try again.`);
  }

  validationError(message: string = 'Please check the form for errors'): void {
    this.warning(message, 'Validation Error');
  }

  sessionExpiring(minutesLeft: number): void {
    this.warning(
      `Your session will expire in ${minutesLeft} minute${minutesLeft > 1 ? 's' : ''}`,
      'Session Expiring'
    );
  }
}
```

---

## 5. Auth Guard

### `core/guards/auth.guard.ts`
```typescript
import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    
    if (this.authService.isAuthenticated()) {
      return true;
    }

    // Store the attempted URL for redirecting
    return this.router.createUrlTree(['/auth/login'], {
      queryParams: { returnUrl: state.url }
    });
  }
}
```

---

## 6. Role Guard

### `core/guards/role.guard.ts`
```typescript
import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService, UserRole } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(
    private router: Router,
    private authService: AuthService,
    private notificationService: NotificationService
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    
    const requiredRoles = route.data['roles'] as UserRole[];
    
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    if (this.authService.hasAnyRole(requiredRoles)) {
      return true;
    }

    this.notificationService.error('You do not have permission to access this page');
    return this.router.createUrlTree(['/dashboard']);
  }
}
```

---

## 7. Auth Interceptor

### `core/interceptors/auth.interceptor.ts`
```typescript
import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { environment } from '../../../environments/environment';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.authService.getToken();
    const isApiUrl = request.url.startsWith(environment.apiBaseUrl);
    
    if (token && isApiUrl) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
    }

    return next.handle(request);
  }
}
```

---

## 8. Error Interceptor

### `core/interceptors/error.interceptor.ts`
```typescript
import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';
import { Router } from '@angular/router';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred';

        if (error.error instanceof ErrorEvent) {
          // Client-side error
          errorMessage = error.error.message;
        } else {
          // Server-side error
          switch (error.status) {
            case 400:
              errorMessage = this.handleBadRequest(error);
              break;
            case 401:
              this.handleUnauthorized();
              errorMessage = 'Session expired. Please login again.';
              break;
            case 403:
              errorMessage = 'You do not have permission to perform this action.';
              break;
            case 404:
              errorMessage = 'Resource not found.';
              break;
            case 500:
              errorMessage = 'Server error. Please try again later.';
              break;
            default:
              errorMessage = error.error?.message || error.message || 'An unexpected error occurred';
          }
        }

        this.notificationService.error(errorMessage);
        return throwError(() => error);
      })
    );
  }

  private handleBadRequest(error: HttpErrorResponse): string {
    if (error.error?.errors) {
      // Validation errors
      const errors = error.error.errors;
      const errorMessages = Object.keys(errors).map(key => errors[key].join(', '));
      return errorMessages.join('; ');
    }
    return error.error?.message || 'Invalid request';
  }

  private handleUnauthorized(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
```

---

## 9. Loading Interceptor

### `core/interceptors/loading.interceptor.ts`
```typescript
import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap, finalize } from 'rxjs/operators';
import { LoadingService } from '../services/loading.service';

@Injectable()
export class LoadingInterceptor implements HttpInterceptor {
  private totalRequests = 0;

  constructor(private loadingService: LoadingService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    this.totalRequests++;
    this.loadingService.show();

    return next.handle(request).pipe(
      finalize(() => {
        this.totalRequests--;
        if (this.totalRequests === 0) {
          this.loadingService.hide();
        }
      })
    );
  }
}
```

### `core/services/loading.service.ts`
```typescript
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  show(): void {
    this.loadingSubject.next(true);
  }

  hide(): void {
    this.loadingSubject.next(false);
  }
}
```

---

## 10. Has Permission Directive

### `shared/directives/has-permission.directive.ts`
```typescript
import { Directive, Input, TemplateRef, ViewContainerRef, OnInit } from '@angular/core';
import { PermissionsService } from '../../core/services/permissions.service';

@Directive({
  selector: '[appHasPermission]'
})
export class HasPermissionDirective implements OnInit {
  @Input() appHasPermission!: { module: string; action: 'view' | 'create' | 'edit' | 'delete' | 'export' };

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private permissionsService: PermissionsService
  ) {}

  ngOnInit(): void {
    this.updateView();
  }

  private updateView(): void {
    const hasPermission = this.permissionsService.hasPermission(
      this.appHasPermission.module,
      this.appHasPermission.action
    );

    if (hasPermission) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else {
      this.viewContainer.clear();
    }
  }
}
```

**Usage:**
```html
<button *appHasPermission="{ module: 'bookings', action: 'create' }">
  Create Booking
</button>
```

---

## 📝 Continue with App Shell Layout?

Next I'll create:
- Sidebar Component (collapsible, role-aware menu)
- Topbar Component (breadcrumbs, user menu, quick actions)
- App Shell Component (main layout wrapper)

Should I continue with the layout components?
