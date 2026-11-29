import { AfterViewInit, Component, ElementRef, Input, OnChanges, OnDestroy, signal, ViewChild } from '@angular/core';
import type { FileViewerInstance, FileViewerRendererPlugin } from '@file-viewer/core';

export type OfficePreviewFormat = 'xls' | 'xlsx' | 'ppt' | 'pptx';

@Component({
  selector: 'noah-office-preview',
  standalone: true,
  templateUrl: './office-preview.component.html',
  styleUrl: './office-preview.component.scss',
})
export class NoahOfficePreviewComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input({ required: true }) url!: string;
  @Input({ required: true }) fileName!: string;
  @Input({ required: true }) format!: OfficePreviewFormat;
  @Input({ required: true }) zoom!: number;
  @ViewChild('surface', { static: true }) private surface!: ElementRef<HTMLDivElement>;
  readonly status = signal<'loading' | 'ready' | 'failed'>('loading');
  private readonly abort = new AbortController();
  private viewer?: FileViewerInstance;
  private baseScale = 1;

  get isSpreadsheet(): boolean {
    return this.format === 'xls' || this.format === 'xlsx';
  }

  get officeName(): string {
    return this.isSpreadsheet ? 'Excel' : 'PowerPoint';
  }

  async ngAfterViewInit(): Promise<void> {
    try {
      const [{ createViewer }, renderer, response] = await Promise.all([
        import('@file-viewer/core'),
        this.isSpreadsheet
          ? import('@file-viewer/renderer-spreadsheet').then((module) => module.spreadsheetRenderer)
          : import('@file-viewer/renderer-presentation').then((module) => module.presentationRenderer),
        fetch(this.url, { signal: this.abort.signal }),
      ]);
      if (!response.ok) throw new Error('Attachment could not be loaded.');
      const buffer = await response.arrayBuffer();
      if (this.abort.signal.aborted) return;

      const assets = new URL('document-preview-assets/', new URL(import.meta.url));
      this.viewer = createViewer(this.surface.nativeElement, {
        signal: this.abort.signal,
        options: {
          renderers: [renderer as FileViewerRendererPlugin],
          autoRenderers: false,
          styleIsolation: 'shadow',
          theme: 'light',
          locale: 'zh-TW',
          toolbar: false,
          search: false,
          zoomGestures: false,
          fit: { mode: this.isSpreadsheet ? 'actual' : 'width', resize: 'initial' },
          spreadsheet: { worker: false },
          presentation: {
            workerUrl: new URL('pptx.worker.js', assets),
            pptWorkerUrl: new URL('pptjs.worker.js', assets),
            pptCache: false,
          },
        },
      });

      const session = await this.viewer.load({ buffer, filename: this.fileName });
      if (this.abort.signal.aborted) return;
      if (!session) throw new Error('Attachment could not be rendered.');

      this.baseScale = this.viewer.getZoomState().scale;
      this.status.set('ready');
      this.applyZoom();
    } catch {
      if (!this.abort.signal.aborted) this.status.set('failed');
    }
  }

  ngOnChanges(): void {
    this.applyZoom();
  }

  ngOnDestroy(): void {
    this.abort.abort();
    void this.viewer?.destroy().catch(() => undefined);
  }

  private applyZoom(): void {
    if (this.status() !== 'ready') return;
    void this.viewer?.applyViewState({ scale: this.baseScale * this.zoom / 100 }, { action: 'zoom-change' })
      .catch(() => undefined);
  }
}
