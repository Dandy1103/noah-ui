import { Component } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { NoahTableComponent } from './table.component';
import { NoahTableHeaderComponent } from './table-header.component';
import { NoahTableRowsComponent } from './table-rows.component';
import type { NoahTableHeader, NoahTableRow } from './table.types';

@Component({
  selector: 'storybook-table-example',
  standalone: true,
  imports: [NoahTableComponent, NoahTableHeaderComponent, NoahTableRowsComponent],
  templateUrl: './table.stories.html',
})
class TableExample {
  readonly headers: NoahTableHeader[] = [
    { label: '員工編號', span: 2 },
    { label: '姓名', span: 4 },
    { label: '部門', span: 3 },
  ];

  readonly rows: NoahTableRow[] = [
    { key: 'E00001', cells: ['E00001', '鄭丞恩', '人資部'] },
    { key: 'E00013', cells: ['E00013', '謝宜臻', '資訊部'] },
  ];
}

const meta: Meta<TableExample> = {
  title: 'Table',
  component: TableExample,
};

export default meta;
type Story = StoryObj<TableExample>;

export const EmployeeList: Story = {};
