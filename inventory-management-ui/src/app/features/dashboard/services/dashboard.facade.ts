import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, finalize } from 'rxjs';
import { DashboardApiService, DashboardKpis, NeedsAttentionItem } from '../../../core/services/api/dashboard-api.service';
import { NotificationService } from '../../../core/services/notification.service';

interface DashboardState {
  kpis: DashboardKpis | null;
  needsAttention: NeedsAttentionItem[];
  loading: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardFacade {
  private stateSubject = new BehaviorSubject<DashboardState>({
    kpis: null,
    needsAttention: [],
    loading: false
  });

  public state$ = this.stateSubject.asObservable();

  constructor(
    private dashboardApi: DashboardApiService,
    private notificationService: NotificationService
  ) {}

  loadDashboard(): void {
    this.updateState({ loading: true });

    this.dashboardApi.getDashboardKPIs()
      .pipe(finalize(() => this.updateState({ loading: false })))
      .subscribe({
        next: (kpis) => {
          this.updateState({ kpis });
          this.loadNeedsAttention();
        },
        error: () => {
          this.notificationService.error('Failed to load dashboard data');
        }
      });
  }

  private loadNeedsAttention(): void {
    this.dashboardApi.getNeedsAttention()
      .subscribe({
        next: (needsAttention) => {
          this.updateState({ needsAttention });
        }
      });
  }

  private updateState(partial: Partial<DashboardState>): void {
    const currentState = this.stateSubject.value;
    this.stateSubject.next({ ...currentState, ...partial });
  }

  get kpis$(): Observable<DashboardKpis | null> {
    return new Observable(observer => {
      this.state$.subscribe(state => observer.next(state.kpis));
    });
  }

  get needsAttention$(): Observable<NeedsAttentionItem[]> {
    return new Observable(observer => {
      this.state$.subscribe(state => observer.next(state.needsAttention));
    });
  }

  get loading$(): Observable<boolean> {
    return new Observable(observer => {
      this.state$.subscribe(state => observer.next(state.loading));
    });
  }
}
