import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  templateUrl: './empty-state.component.html',
  styleUrls: ['./empty-state.component.scss']
})
export class EmptyStateComponent {
  @Input() icon = 'pi pi-inbox';
  @Input() message = 'No data available';
  @Input() description = '';
  @Input() actionLabel = '';
  @Input() actionIcon = '';
}
