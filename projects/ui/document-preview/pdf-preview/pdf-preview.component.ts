import { AfterViewInit, Component, ElementRef, Input, OnDestroy, signal, ViewChild } from '@angular/core';
import { NoahButtonComponent } from '@dandy1103/ui';
import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from 'pdfjs-dist';

@Component({
  selector: 'noah-pdf-preview',
  standalone: true,
  imports: [NoahButtonComponent],
  templateUrl: './pdf-preview.component.html',
  styleUrl: './pdf-preview.component.scss',
})
export class NoahPdfPreviewComponent implements AfterViewInit, OnDestroy {
  @Input({ required: true }) url!: string;
  @ViewChild('pageCanvas', { static: true }) private pageCanvas!: ElementRef<HTMLCanvasElement>;
  readonly loading = signal(true);
  readonly failed = signal(false);
  readonly pageNumber = signal(1);
  readonly pageCount = signal(0);
  private readonly abort = new AbortController();
  private document?: PDFDocumentProxy;
  private loadingTask?: PDFDocumentLoadingTask;
  private renderTask?: RenderTask;

  async ngAfterViewInit(): Promise<void> {
    try {
      const [{ getDocument, GlobalWorkerOptions }, response] = await Promise.all([
        import('pdfjs-dist'),
        fetch(this.url, { signal: this.abort.signal }),
      ]);
      const data = await response.arrayBuffer();
      if (this.abort.signal.aborted) return;

      // Resolve beside this module in both standalone and federated builds.
      const moduleUrl = new URL(import.meta.url);
      const assets = new URL('document-preview-assets/', moduleUrl);
      GlobalWorkerOptions.workerSrc = new URL('pdf.worker.min.mjs', assets).href;
      this.loadingTask = getDocument({
        data,
        cMapUrl: new URL('cmaps/', assets).href,
        iccUrl: new URL('iccs/', assets).href,
        standardFontDataUrl: new URL('standard_fonts/', assets).href,
        wasmUrl: new URL('wasm/', assets).href,
      });
      this.document = await this.loadingTask.promise;
      this.pageCount.set(this.document.numPages);
      await this.showPage(1);
    } catch {
      if (!this.abort.signal.aborted) this.failed.set(true);
    }
  }

  async showPage(number: number): Promise<void> {
    if (!this.document || this.renderTask || number < 1 || number > this.pageCount()) return;
    this.loading.set(true);
    try {
      const page = await this.document.getPage(number);
      if (this.abort.signal.aborted) return;
      const size = page.getViewport({ scale: 1 });
      const scale = Math.min(2, 1600 / Math.max(size.width, size.height));
      const viewport = page.getViewport({ scale });
      const canvas = this.pageCanvas.nativeElement;
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      this.renderTask = page.render({ canvas, viewport });
      await this.renderTask.promise;
      this.pageNumber.set(number);
    } catch {
      if (!this.abort.signal.aborted) this.failed.set(true);
    } finally {
      this.renderTask = undefined;
      this.loading.set(false);
    }
  }

  ngOnDestroy(): void {
    this.abort.abort();
    this.renderTask?.cancel();
    void this.loadingTask?.destroy().catch(() => undefined);
  }
}
