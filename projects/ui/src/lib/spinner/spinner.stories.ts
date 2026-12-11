import type { Meta, StoryObj } from '@storybook/angular-vite';
import { NoahSpinnerComponent } from './spinner.component';

const meta: Meta<NoahSpinnerComponent> = {
  title: 'Spinner',
  component: NoahSpinnerComponent,
  args: {
    label: '讀取中',
  },
};

export default meta;
type Story = StoryObj<NoahSpinnerComponent>;

export const Default: Story = {};
