import { Component, Input } from '@angular/core';
import { NoahSpinnerComponent } from '../spinner/spinner.component';

@Component({
  selector: 'noah-loading-mask',
  standalone: true,
  imports: [NoahSpinnerComponent],
  templateUrl: './loading-mask.component.html',
  styleUrl: './loading-mask.component.scss',
})
export class NoahLoadingMaskComponent {
  @Input() label = '加載中...';
  @Input() phase: 'hidden' | 'visible' | 'leaving' = 'visible';
  @Input() fadeDuration = '150ms';
}
