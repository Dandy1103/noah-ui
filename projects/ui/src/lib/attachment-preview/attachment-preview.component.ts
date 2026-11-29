import { NgTemplateOutlet } from '@angular/common';
import { afterNextRender, Component, ElementRef, EventEmitter, Input, Output, signal, TemplateRef, ViewChild } from '@angular/core';
import { NoahDialogComponent } from '../dialog/dialog.component';

@Component({
  selector: 'noah-attachment-preview',
  standalone: true,
  imports: [NgTemplateOutlet, NoahDialogComponent],
  templateUrl: './attachment-preview.component.html',
  styleUrl: './attachment-preview.component.scss',
})
export class NoahAttachmentPreviewComponent {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) url!: string;
  @Input({ required: true }) fileName!: string;
  @Input() previewContent: TemplateRef<{ $implicit: number }> | null = null;
  @Input() trigger: HTMLElement | null = null;
  @Output() readonly closed = new EventEmitter<void>();

  @ViewChild('previewDownload') private previewDownload?: ElementRef<HTMLAnchorElement>;
  readonly minZoom = 50;
  readonly maxZoom = 250;
  readonly zoom = signal(100);

  constructor() {
    afterNextRender(() => this.previewDownload?.nativeElement.focus());
  }

  changeZoom(step: number): void {
    this.zoom.update((zoom) => Math.min(this.maxZoom, Math.max(this.minZoom, zoom + step)));
  }

  closePreview(): void {
    const trigger = this.trigger;
    this.closed.emit();
    trigger?.focus();
  }
}
