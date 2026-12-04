import { booleanAttribute, Component, EventEmitter, Input, numberAttribute, Output, ViewEncapsulation } from '@angular/core';
import { NoahPagerComponent } from '../pager/pager.component';
import type { NoahTableDensity, NoahTableVariant } from './table.types';

export type {
  NoahTableCell,
  NoahTableDensity,
  NoahTableField,
  NoahTableFieldRow,
  NoahTableHeader,
  NoahTableRow,
  NoahTableVariant,
} from './table.types';

@Component({
  selector: 'noah-table',
  standalone: true,
  imports: [NoahPagerComponent],
  encapsulation: ViewEncapsulation.None,
  host: { class: 'u-min-w-0' },
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class NoahTableComponent {
  @Input() variant: NoahTableVariant = 'default';
  @Input() density: NoahTableDensity | null = null;
  @Input() ariaLabel = '';
  @Input() ariaLabelledby = '';
  @Input({ transform: numberAttribute }) rowsPerPage: number | null = null;
  @Input({ transform: booleanAttribute }) pager = false;
  @Input() page = 1;
  @Input() pageCount = 1;
  @Output() readonly pageChange = new EventEmitter<number>();
}
