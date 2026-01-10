import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skeleton-loader',
  templateUrl: './skeleton-loader.component.html',
  styleUrls: ['./skeleton-loader.component.scss']
})
export class SkeletonLoaderComponent {
  @Input() rows = 5;
  @Input() type: 'table' | 'card' | 'form' = 'table';

  get rowArray(): number[] {
    return Array(this.rows).fill(0).map((_, i) => i);
  }
}
