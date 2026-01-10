import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-role-chips',
  template: `
    <div class="role-chips-container">
      <p-chip *ngFor="let role of visibleRoles" 
              [label]="role"
              styleClass="role-chip">
      </p-chip>
      <p-chip *ngIf="hasMoreRoles()" 
              [label]="'+' + remainingCount()"
              styleClass="role-chip-more"
              [pTooltip]="getRemainingRolesText()"
              tooltipPosition="top">
      </p-chip>
    </div>
  `,
  styles: [`
    .role-chips-container {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: center;
    }
    
    ::ng-deep .role-chip {
      background: #e0e7ff;
      color: #4338ca;
      font-size: 0.85rem;
      font-weight: 500;
    }
    
    ::ng-deep .role-chip-more {
      background: #f3f4f6;
      color: #6b7280;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: help;
    }
  `]
})
export class RoleChipsComponent {
  @Input() roles: string[] = [];
  @Input() maxVisible: number = 3;

  get visibleRoles(): string[] {
    return this.roles.slice(0, this.maxVisible);
  }

  hasMoreRoles(): boolean {
    return this.roles.length > this.maxVisible;
  }

  remainingCount(): number {
    return this.roles.length - this.maxVisible;
  }

  getRemainingRolesText(): string {
    const remaining = this.roles.slice(this.maxVisible);
    return remaining.join(', ');
  }
}
