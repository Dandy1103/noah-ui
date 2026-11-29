import { Component } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import { NoahTableComponent } from './table.component';

@Component({
  selector: 'storybook-table-example',
  standalone: true,
  imports: [NoahTableComponent],
  templateUrl: './table.stories.html',
})
class TableExample {}

const meta: Meta<TableExample> = {
  title: 'Table',
  component: TableExample,
};

export default meta;
type Story = StoryObj<TableExample>;

export const EmployeeList: Story = {};
