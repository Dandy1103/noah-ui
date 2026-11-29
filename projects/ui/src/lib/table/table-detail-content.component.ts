import { Component, Input } from '@angular/core';
import { NoahAttachmentListComponent, type NoahAttachmentListItem } from '../attachment-list/attachment-list.component';

export type NoahTableDetailAttachment = NoahAttachmentListItem;

@Component({
  selector: 'noah-table-detail-content',
  standalone: true,
  imports: [NoahAttachmentListComponent],
  host: { '[class.with-heading]': 'heading !== undefined' },
  templateUrl: './table-detail-content.component.html',
  styleUrl: './table-detail-content.component.scss',
})
export class NoahTableDetailContentComponent {
  @Input({ required: true }) body!: string;
  @Input() heading?: string;
  @Input() description?: string;
  @Input() bodyLabel = '內文';
  @Input() attachments: readonly NoahTableDetailAttachment[] | null | undefined;
  @Input() attachmentsLabel = '附件';
}
