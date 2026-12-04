import { booleanAttribute, Component, EventEmitter, Input, Output } from '@angular/core';

let nextId = 0;

@Component({
  selector: 'noah-option-card',
  standalone: true,
  templateUrl: './option-card.component.html',
  styleUrl: './option-card.component.scss',
})
export class NoahOptionCardComponent {
  @Input() label = '';
  @Input() description = '';
  @Input({ transform: booleanAttribute }) checked = false;
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input({ transform: booleanAttribute }) framed = false;
  @Output() readonly checkedChange = new EventEmitter<boolean>();

  readonly controlId = `noah-option-card-${nextId++}`;

  onChange(event: Event): void {
    if (this.disabled) return;
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    this.checkedChange.emit(target.checked);
  }
}
