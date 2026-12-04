import {
  booleanAttribute,
  Component,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
} from '@angular/core';
import { NoahButtonComponent, type NoahButtonVariant } from '../button/button.component';

let nextId = 0;
const openDialogStack: NoahDialogComponent[] = [];

@Component({
  selector: 'noah-dialog',
  standalone: true,
  imports: [NoahButtonComponent],
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.scss',
})
export class NoahDialogComponent implements OnChanges, OnDestroy {
  @Input({ transform: booleanAttribute }) open = false;
  @Input() mode: 'alert' | 'confirm' | 'content' = 'content';
  @Input() title = '';
  @Input() subtitle = '';
  @Input() message = '';
  @Input() eyebrow = '';
  @Input() size: 'small' | 'medium' | 'large' = 'medium';
  @Input() layout: 'center' | 'panel' = 'center';
  @Input({ transform: booleanAttribute }) closeOnBackdrop = true;
  @Input({ transform: booleanAttribute }) showClose = true;
  @Input() closeLabel = '關閉';
  @Input() confirmLabel = '確認';
  @Input() cancelLabel = '取消';
  @Input() confirmVariant: NoahButtonVariant = 'primary';
  @Output() readonly closed = new EventEmitter<void>();
  @Output() readonly confirmed = new EventEmitter<void>();
  @Output() readonly cancelled = new EventEmitter<void>();

  readonly titleId = `noah-dialog-title-${nextId++}`;
  readonly messageId = `noah-dialog-message-${nextId++}`;
  private stackIndex = -1;

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['open']) return;
    this.syncOpenStack(this.open);
  }

  ngOnDestroy(): void {
    this.syncOpenStack(false);
  }

  close(): void {
    if (!this.open) return;
    this.closed.emit();
  }

  confirm(): void {
    if (!this.open) return;
    this.confirmed.emit();
    this.closed.emit();
  }

  cancel(): void {
    if (!this.open) return;
    this.cancelled.emit();
    this.closed.emit();
  }

  onBackdropClick(): void {
    if (!this.isTopmostOpen()) return;
    if (this.closeOnBackdrop) this.close();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (!this.isTopmostOpen()) return;
    this.close();
  }

  scrimZIndex(): number | null {
    if (!this.open || this.stackIndex < 0) return null;
    return 300 + this.stackIndex * 10;
  }

  private syncOpenStack(isOpen: boolean): void {
    const index = openDialogStack.indexOf(this);
    if (isOpen) {
      if (index >= 0) {
        this.stackIndex = index;
        return;
      }
      openDialogStack.push(this);
      this.stackIndex = openDialogStack.length - 1;
      return;
    }
    if (index < 0) {
      this.stackIndex = -1;
      return;
    }
    openDialogStack.splice(index, 1);
    this.stackIndex = -1;
    openDialogStack.forEach((dialog, nextIndex) => {
      dialog.stackIndex = nextIndex;
    });
  }

  private isTopmostOpen(): boolean {
    return this.open && openDialogStack.at(-1) === this;
  }
}
