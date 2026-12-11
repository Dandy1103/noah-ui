import type { Meta, StoryObj } from '@storybook/angular-vite';
import { NoahIconButtonComponent } from './icon-button.component';

const meta: Meta<NoahIconButtonComponent> = {
  title: 'IconButton',
  component: NoahIconButtonComponent,
  args: {
    label: '修改',
    icon: 'edit',
    variant: 'secondary',
    type: 'button',
    disabled: false,
  },
  argTypes: {
    variant: {
      control: 'radio',
      options: ['primary', 'secondary', 'danger', 'outline'],
    },
    icon: {
      control: 'radio',
      options: ['edit', 'delete', 'withdraw', 'send', 'recall', 'view', 'drag', 'add', 'more'],
    },
  },
};

export default meta;
type Story = StoryObj<NoahIconButtonComponent>;

export const Edit: Story = {};

export const Delete: Story = {
  args: { icon: 'delete', label: '刪除', variant: 'danger' },
};

export const Withdraw: Story = {
  args: { icon: 'withdraw', label: '下架', variant: 'danger' },
};

export const Send: Story = {
  args: { icon: 'send', label: '送出', variant: 'primary' },
};

export const Recall: Story = {
  args: { icon: 'recall', label: '回收', variant: 'secondary' },
};

export const View: Story = {
  args: { icon: 'view', label: '查看', variant: 'primary' },
};

export const Drag: Story = {
  args: { icon: 'drag', label: '拖曳排序', variant: 'secondary' },
};

export const Add: Story = {
  args: { icon: 'add', label: '新增', variant: 'outline' },
};

export const More: Story = {
  args: { icon: 'more', label: '更多操作', variant: 'primary' },
};

export const Primary: Story = {
  args: { variant: 'primary' },
};

export const Disabled: Story = {
  args: { disabled: true },
};
