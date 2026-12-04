import { Component, Input, ViewEncapsulation } from '@angular/core';
import type { NoahTableFieldRow } from './table.types';

interface NoahTableFieldItem {
  label: string;
  value: string;
  colspan: number | null;
}

@Component({
  selector: 'noah-table-fields',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
  templateUrl: './table-fields.component.html',
})
export class NoahTableFieldsComponent {
  @Input({ required: true }) rows: NoahTableFieldRow[] = [];

  get fieldRows(): NoahTableFieldItem[][] {
    return this.rows.map((row) => {
      const items = Array.isArray(row) ? row : [row];
      return items.map((field) => ({
        label: field.label,
        value: field.value == null ? '' : String(field.value),
        colspan: field.colspan ?? null,
      }));
    });
  }
}
