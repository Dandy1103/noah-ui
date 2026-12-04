import { Component, Input } from '@angular/core';

export type NoahReadonlyFieldTone = '' | 'brand' | 'secondary';

@Component({
  selector: 'noah-readonly-field',
  standalone: true,
  templateUrl: './readonly-field.component.html',
  styleUrl: './readonly-field.component.scss',
})
export class NoahReadonlyFieldComponent {
  @Input() label = '';
  @Input() value = '';
  @Input() title = '';
  @Input() valueTone: NoahReadonlyFieldTone = '';
}
