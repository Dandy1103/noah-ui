import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface NoahAttachmentListItem {
  name: string;
  url: string;
  displayName?: string;
}

export type NoahAttachmentPreviewMode = 'document' | 'image' | undefined;

export interface NoahAttachmentPreviewRequest<T extends NoahAttachmentListItem> {
  attachment: T;
  trigger: HTMLButtonElement;
}

@Component({
  selector: 'noah-attachment-list',
  standalone: true,
  templateUrl: './attachment-list.component.html',
  styleUrl: './attachment-list.component.scss',
})
export class NoahAttachmentListComponent<T extends NoahAttachmentListItem = NoahAttachmentListItem> {
  @Input({ required: true }) attachments: readonly T[] | null | undefined;
  @Input() heading = '附件';
  @Input() previewMode: (attachment: T) => NoahAttachmentPreviewMode = () => undefined;
  @Output() readonly previewRequested = new EventEmitter<NoahAttachmentPreviewRequest<T>>();

  label(attachment: T): string {
    return attachment.displayName?.trim() || attachment.name;
  }
}
