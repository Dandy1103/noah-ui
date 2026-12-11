import { Component, Input } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { NoahSelectComponent } from './select.component';

@Component({
  selector: 'storybook-select-example',
  standalone: true,
  imports: [NoahSelectComponent],
  templateUrl: './select.stories.html',
})
class SelectExample {
  @Input() label = '';
  @Input() errorMessage = '';
  @Input() placeholder = '';
  @Input() value = '';
  @Input() options: NoahSelectComponent['options'] = [];
}

const meta: Meta<SelectExample> = {
  title: 'Select',
  component: SelectExample,
  args: {
    label: '對象',
    errorMessage: '',
    placeholder: '請選擇',
    value: '',
    options: [
      { value: 'all', label: '全部' },
      { value: 'staff', label: '全員' },
      { value: 'unit', label: '部門' },
    ],
  },
};

export default meta;
type Story = StoryObj<SelectExample>;

export const Default: Story = {};

export const WithError: Story = {
  args: { value: '', errorMessage: '請選擇對象' },
};
