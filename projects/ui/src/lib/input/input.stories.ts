import { Component, Input } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { NoahInputComponent } from './input.component';

@Component({
  selector: 'storybook-input-example',
  standalone: true,
  imports: [NoahInputComponent],
  templateUrl: './input.stories.html',
})
class InputExample {
  @Input() label = '';
  @Input() errorMessage = '';
  @Input() type: NoahInputComponent['type'] = 'text';
  @Input() placeholder = '';
  @Input() value = '';
  @Input() disabled = false;
  @Input() invalid = false;
}

const meta: Meta<InputExample> = {
  title: 'Input',
  component: InputExample,
  args: {
    label: '帳號',
    errorMessage: '',
    type: 'text',
    placeholder: '帳號',
    value: '',
    disabled: false,
    invalid: false,
  },
};

export default meta;
type Story = StoryObj<InputExample>;

export const Text: Story = {};

export const Invalid: Story = {
  args: { invalid: true, errorMessage: '帳號或密碼錯誤' },
};

export const Disabled: Story = {
  args: { disabled: true },
};
