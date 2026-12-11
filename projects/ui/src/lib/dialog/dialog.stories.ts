import { Component, Input } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { NoahButtonComponent } from '../button/button.component';
import { NoahCheckboxComponent } from '../checkbox/checkbox.component';
import { NoahDialogComponent } from './dialog.component';

@Component({
  selector: 'storybook-dialog-example',
  standalone: true,
  imports: [NoahDialogComponent, NoahButtonComponent, NoahCheckboxComponent],
  templateUrl: './dialog.stories.html',
})
class DialogExample {
  @Input() open = false;
  @Input() mode: NoahDialogComponent['mode'] = 'content';
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() subtitle = '';
  @Input() message = '';
  @Input() size: NoahDialogComponent['size'] = 'medium';
  @Input() closeOnBackdrop = true;
  @Input() showClose = true;
  @Input() confirmVariant: NoahDialogComponent['confirmVariant'] = 'primary';
}

const meta: Meta<DialogExample> = {
  title: 'Dialog',
  component: DialogExample,
  args: {
    open: true,
    mode: 'content',
    eyebrow: '權限管理',
    title: '編輯權限',
    subtitle: '王小明 · ming@example.com',
    message: '',
    size: 'medium',
    closeOnBackdrop: true,
    showClose: true,
  },
};

export default meta;
type Story = StoryObj<DialogExample>;

export const Default: Story = {};
export const Small: Story = { args: { size: 'small', title: '確認操作' } };
export const Large: Story = { args: { size: 'large', title: '編輯權限' } };
export const Alert: Story = {
  args: { mode: 'alert', eyebrow: '', title: '已儲存', message: '員工資料已成功更新。', showClose: false },
};
export const AlertWithoutTitle: Story = {
  args: { mode: 'alert', eyebrow: '', title: '', message: '員工資料已成功更新。', showClose: false },
};
export const Confirm: Story = {
  args: { mode: 'confirm', eyebrow: '', title: '刪除公告？', message: '刪除後無法復原，確定要繼續嗎？', confirmVariant: 'danger', showClose: false },
};
