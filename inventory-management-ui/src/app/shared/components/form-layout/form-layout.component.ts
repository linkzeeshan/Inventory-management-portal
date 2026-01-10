import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-form-layout',
  templateUrl: './form-layout.component.html',
  styleUrls: ['./form-layout.component.scss']
})
export class FormLayoutComponent {
  @Input() title = '';
  @Input() columns: 1 | 2 = 2;
  @Input() showCard = true;
}
