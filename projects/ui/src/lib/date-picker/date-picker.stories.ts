import { Component, Input } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { NoahDatePickerComponent } from './date-picker.component';

@Component({
  selector: 'storybook-date-picker-example',
  standalone: true,
  imports: [NoahDatePickerComponent],
  templateUrl: './date-picker.stories.html',
})
class DatePickerExample {
  @Input() label = '';
}

const meta: Meta<DatePickerExample> = {
  title: 'Date Picker',
  component: DatePickerExample,
  args: { label: '日期' },
};

export default meta;
type Story = StoryObj<DatePickerExample>;

export const Default: Story = {};
