import { NgTemplateOutlet } from '@angular/common';
import { booleanAttribute, Component, EventEmitter, HostListener, Input, Output, TemplateRef } from '@angular/core';

export interface NoahFileUploadItem {
  name: string;
  displayName?: string;
}

let nextUploadId = 0;

@Component({
  selector: 'noah-file-upload',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.scss',
})
export class NoahFileUploadComponent<T extends NoahFileUploadItem = NoahFileUploadItem> {
  @Input() label = '';
  @Input() title = '選擇附件';
  @Input() hint = '可一次選擇多個檔案';
  @Input() accept = '';
  @Input({ transform: booleanAttribute }) multiple = true;
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input() files: readonly T[] = [];
  @Input() editingFile: T | null = null;
  @Input() fileNameEditor: TemplateRef<{ $implicit: T }> | null = null;
  @Input() fileActions: TemplateRef<{ $implicit: T; editing: boolean }> | null = null;
  @Output() readonly filesSelected = new EventEmitter<File[]>();
  @Output() readonly remove = new EventEmitter<number>();
  readonly inputId = `noah-file-upload-${++nextUploadId}`;

  onPick(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = input.files ? Array.from(input.files) : [];
    input.value = '';
    this.emitAcceptedFiles(files);
  }

  onPaste(event: ClipboardEvent): void {
    if (this.disabled) return;
    const files = this.filesFromClipboard(event);
    if (!files.length) return;
    event.preventDefault();
    event.stopPropagation();
    this.emitAcceptedFiles(files);
  }

  @HostListener('paste', ['$event'])
  onHostPaste(event: ClipboardEvent): void {
    this.onPaste(event);
  }

  private emitAcceptedFiles(files: readonly File[]): void {
    const accepted = files.filter((file) => this.acceptsFile(file));
    if (!accepted.length) return;
    this.filesSelected.emit(this.multiple ? [...accepted] : [accepted[0]]);
  }

  private filesFromClipboard(event: ClipboardEvent): File[] {
    const data = event.clipboardData;
    if (!data) return [];
    const fromFiles = Array.from(data.files ?? []);
    if (fromFiles.length) return fromFiles;
    const fromItems: File[] = [];
    for (const item of Array.from(data.items ?? [])) {
      if (item.kind !== 'file') continue;
      const file = item.getAsFile();
      if (file) fromItems.push(file);
    }
    return fromItems;
  }

  private acceptsFile(file: File): boolean {
    const accept = this.accept.trim();
    if (!accept) return true;
    return accept.split(',').some((token) => {
      const rule = token.trim().toLocaleLowerCase('en-US');
      if (!rule) return false;
      if (rule.endsWith('/*')) {
        const prefix = rule.slice(0, -1);
        return file.type.toLocaleLowerCase('en-US').startsWith(prefix);
      }
      if (rule.startsWith('.')) {
        return file.name.toLocaleLowerCase('en-US').endsWith(rule);
      }
      return file.type.toLocaleLowerCase('en-US') === rule;
    });
  }
}
