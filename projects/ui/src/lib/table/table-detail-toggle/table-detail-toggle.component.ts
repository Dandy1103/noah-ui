import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'button[noahTableDetailToggle]',
  standalone: true,
  host: {
    type: 'button',
    '[attr.aria-expanded]': 'expanded',
    '(click)': 'requestToggle($event)',
  },
  templateUrl: './table-detail-toggle.component.html',
  styleUrl: './table-detail-toggle.component.scss',
})
export class NoahTableDetailToggleComponent {
  @Input({ alias: 'noahTableDetailToggle', required: true }) label!: string;
  @Input({ required: true }) expanded!: boolean;
  @Output() readonly toggleRequested = new EventEmitter<void>();

  requestToggle(event: MouseEvent): void {
    // The surrounding table row also handles clicks.
    event.stopPropagation();
    this.toggleRequested.emit();
  }
}
