import { Component, Input, OnInit, signal, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'noah-word-preview',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './word-preview.component.html',
  styleUrl: './word-preview.component.scss',
})
export class NoahWordPreviewComponent implements OnInit {
  @Input({ required: true }) url!: string;
  @Input({ required: true }) format!: 'doc' | 'docx';
  readonly html = signal('');
  readonly failed = signal(false);

  async ngOnInit(): Promise<void> {
    try {
      const bytes = await (await fetch(this.url)).arrayBuffer();
      const html = this.format === 'docx' ? await this.renderDocx(bytes) : await this.renderDoc(bytes);
      if (html.trim()) this.html.set(html);
      else this.failed.set(true);
    } catch {
      this.failed.set(true);
    }
  }

  private async renderDocx(arrayBuffer: ArrayBuffer): Promise<string> {
    const { default: mammoth } = await import('mammoth');
    const result = await mammoth.convertToHtml({ arrayBuffer }, { includeEmbeddedStyleMap: false });
    return result.value;
  }

  private async renderDoc(bytes: ArrayBuffer): Promise<string> {
    const { parseMsDoc, renderMsDoc } = await import('@file-viewer/doc');
    return renderMsDoc(parseMsDoc(bytes)).html;
  }
}
