import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';

export interface DrawerTab {
  label: string;
  icon?: string;
  content?: string;
}

@Component({
  selector: 'app-details-drawer',
  templateUrl: './details-drawer.component.html',
  styleUrls: ['./details-drawer.component.scss']
})
export class DetailsDrawerComponent implements OnInit {
  @Input() visible = false;
  @Input() title = 'Details';
  @Input() tabs: DrawerTab[] = [];
  @Input() fullScreen = false;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() close = new EventEmitter<void>();

  isMobile = false;
  activeTabIndex = 0;

  ngOnInit(): void {
    this.checkMobile();
    window.addEventListener('resize', () => this.checkMobile());
  }

  checkMobile(): void {
    this.isMobile = window.innerWidth < 768;
  }

  get position(): 'right' | 'bottom' | 'left' | 'top' {
    return this.isMobile || this.fullScreen ? 'bottom' : 'right';
  }

  get drawerFullScreen(): boolean {
    return this.isMobile || this.fullScreen;
  }

  onHide(): void {
    this.visible = false;
    this.visibleChange.emit(false);
    this.close.emit();
  }

  onShow(): void {
    this.activeTabIndex = 0;
  }
}
