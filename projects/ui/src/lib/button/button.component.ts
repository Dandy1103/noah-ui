import { booleanAttribute, Component, Input } from '@angular/core';
export type NoahButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
export type NoahButtonSize = 'large' | 'small';

@Component({
  selector: 'noah-button',
  standalone: true,
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class NoahButtonComponent {
  @Input() variant: NoahButtonVariant = 'primary';
  @Input() size: NoahButtonSize = 'large';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() form: string | null = null;
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input() message = '';
  @Input() ariaPressed: boolean | null = null;
}
