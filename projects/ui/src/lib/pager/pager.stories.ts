import { Component, Input } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { NoahPagerComponent } from './pager.component';

@Component({
  selector: 'storybook-pager-example',
  standalone: true,
  imports: [NoahPagerComponent],
  templateUrl: './pager.stories.html',
})
class PagerExample {
  @Input() page = 1;
  @Input() pageCount = 1;
  @Input() disabled = false;
}

const meta: Meta<PagerExample> = {
  title: 'Pager',
  component: PagerExample,
  args: {
    page: 1,
    pageCount: 5,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<PagerExample>;

export const Default: Story = {};
