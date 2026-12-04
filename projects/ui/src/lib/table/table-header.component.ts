import { Component, Input, ViewEncapsulation } from '@angular/core';
import type { NoahTableHeader } from './table.types';

interface NoahTableHeaderItem {
  label: string;
  srOnly: boolean;
  span: number | null;
}

@Component({
  selector: 'noah-table-header',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
  templateUrl: './table-header.component.html',
})
export class NoahTableHeaderComponent {
  @Input({ required: true }) columns: NoahTableHeader[] = [];

  get items(): NoahTableHeaderItem[] {
    return this.columns.map((column) => {
      if (typeof column === 'string') {
        return { label: column, srOnly: false, span: null };
      }
      return {
        label: column.label,
        srOnly: !!column.srOnly,
        span: column.span ?? null,
      };
    });
  }

  get hasColumnSpans(): boolean {
    return this.items.some((item) => item.span !== null);
  }
}
