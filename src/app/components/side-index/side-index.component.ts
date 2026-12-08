import { Component, EventEmitter, Input, Output } from '@angular/core';

export type SectionLink = {
  id: string;
  label: string;
};

@Component({
  selector: 'app-side-index',
  standalone: true,
  templateUrl: './side-index.component.html',
  styleUrl: './side-index.component.css'
})
export class SideIndexComponent {
  @Input({ required: true }) public links: SectionLink[] = [];
  @Input({ required: true }) public isOpen = false;
  @Input({ required: true }) public activeSectionId = 'top';
  @Input({ required: true }) public theme: 'light' | 'dark' = 'light';
  @Input() public closeOnNavigate = false;

  @Output() public readonly toggle = new EventEmitter<void>();
  @Output() public readonly dismiss = new EventEmitter<void>();
  @Output() public readonly themeToggle = new EventEmitter<void>();

  protected onNavigate(): void {
    if (this.closeOnNavigate) {
      this.dismiss.emit();
    }
  }

  protected onEscape(button: HTMLButtonElement): void {
    if (this.isOpen) {
      this.dismiss.emit();
      button.focus();
    }
  }
}
