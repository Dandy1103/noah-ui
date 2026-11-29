import { Directive, Input, numberAttribute } from '@angular/core';

@Directive({
  selector: '[noahTreeIndent]',
  standalone: true,
  host: { '[style.margin-inline-start]': 'indent' },
})
export class NoahTreeIndentDirective {
  @Input({ transform: numberAttribute }) noahTreeIndent = 0;

  get indent(): string {
    const depth = Math.max(0, Math.floor(this.noahTreeIndent) || 0);
    return `calc((var(--spacing-md) + var(--spacing-xs)) * ${depth})`;
  }
}
