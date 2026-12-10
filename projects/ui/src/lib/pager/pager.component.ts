import { booleanAttribute, Component, EventEmitter, Input, Output } from '@angular/core';

type PagerItem = number | 'ellipsis';

@Component({
  selector: 'noah-pager',
  standalone: true,
  templateUrl: './pager.component.html',
  styleUrl: './pager.component.scss',
})
export class NoahPagerComponent {
  @Input() page = 1;
  @Input() pageCount = 1;
  @Input({ transform: booleanAttribute }) disabled = false;
  @Output() readonly pageChange = new EventEmitter<number>();

  get pages(): PagerItem[] {
    const count = this.normalizedPageCount;
    const current = this.current;

    if (count <= 7) {
      return Array.from({ length: count }, (_, index) => index + 1);
    }

    if (current <= 4) {
      return [1, 2, 3, 4, 5, 'ellipsis', count];
    }

    if (current >= count - 3) {
      return [1, 'ellipsis', count - 4, count - 3, count - 2, count - 1, count];
    }

    return [1, 'ellipsis', current - 1, current, current + 1, 'ellipsis', count];
  }

  get current(): number {
    const page = Math.floor(this.page) || 1;
    return Math.min(Math.max(page, 1), this.normalizedPageCount);
  }

  get visible(): boolean {
    return this.pageCount >= 1;
  }

  private get normalizedPageCount(): number {
    return Math.max(1, Math.floor(this.pageCount) || 1);
  }

  go(page: number): void {
    if (this.disabled) return;
    if (page < 1 || page > this.pageCount || page === this.current) return;
    this.pageChange.emit(page);
  }

  shift(offset: number): void {
    this.go(this.current + offset);
  }
}
