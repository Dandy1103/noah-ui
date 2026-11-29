import { cp, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const resolvePackage = createRequire(import.meta.url).resolve;
const output = fileURLToPath(new URL('../dist/ui/document-preview-assets/', import.meta.url));
const pdf = dirname(resolvePackage('pdfjs-dist/package.json'));
const pptWorker = resolvePackage('@file-viewer/ppt/worker.mjs');
const pptxWorker = resolvePackage('@file-viewer/pptx/worker/pptx.worker.js');
const ppt = dirname(resolvePackage('@file-viewer/ppt/package.json'));
const pptx = dirname(resolvePackage('@file-viewer/pptx/package.json'));

await mkdir(output, { recursive: true });
await Promise.all([
  cp(join(pdf, 'build/pdf.worker.min.mjs'), join(output, 'pdf.worker.min.mjs')),
  cp(pptWorker, join(output, 'pptjs.worker.js')),
  cp(pptxWorker, join(output, 'pptx.worker.js')),
  cp(join(pdf, 'LICENSE'), join(output, 'pdfjs-LICENSE')),
  cp(join(ppt, 'LICENSE'), join(output, 'ppt-LICENSE')),
  cp(join(ppt, 'NOTICE.md'), join(output, 'ppt-NOTICE.md')),
  cp(join(pptx, 'LICENSE'), join(output, 'pptx-LICENSE')),
  ...['cmaps', 'iccs', 'standard_fonts', 'wasm'].map(directory =>
    cp(join(pdf, directory), join(output, directory), { recursive: true }),
  ),
]);
