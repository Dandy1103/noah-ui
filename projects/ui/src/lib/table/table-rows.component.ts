import { Component, Input, numberAttribute, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { NoahTableCell, NoahTableRow } from './table.types';

interface NoahTableCellItem {
  text: string;
  title: string;
  warning: boolean;
  stamp: string;
  route: string | string[] | null;
  className: string;
  wrap: boolean;
}

interface NoahTableRowItem {
  key: string | number;
  className: string;
  cells: NoahTableCellItem[];
}

@Component({
  selector: 'noah-table-rows',
  standalone: true,
  imports: [RouterLink],
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
  templateUrl: './table-rows.component.html',
})
export class NoahTableRowsComponent {
  @Input({ required: true }) rows: NoahTableRow[] = [];
  @Input() emptyText = '';
  @Input({ transform: numberAttribute }) emptyColspan: number | null = null;

  get items(): NoahTableRowItem[] {
    return this.rows.map((row, index) => ({
      key: row.key ?? index,
      className: row.className ?? '',
      cells: row.cells.map((cell) => this.normalizeCell(cell)),
    }));
  }

  get colspan(): number | null {
    if (this.emptyColspan != null) return this.emptyColspan;
    return this.items[0]?.cells.length ?? null;
  }

  private normalizeCell(cell: NoahTableCell): NoahTableCellItem {
    if (cell == null || typeof cell === 'string' || typeof cell === 'number') {
      return {
        text: cell == null ? '' : String(cell),
        title: '',
        warning: false,
        stamp: '',
        route: null,
        className: '',
        wrap: false,
      };
    }
    return {
      text: cell.text,
      title: cell.title ?? '',
      warning: !!cell.warning,
      stamp: cell.stamp ?? '',
      route: cell.route ?? null,
      className: cell.className ?? '',
      wrap: !!cell.wrap,
    };
  }
}
