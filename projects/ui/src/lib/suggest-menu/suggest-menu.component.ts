import {
  AfterViewInit,
  booleanAttribute,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnDestroy,
  Output,
  ViewChild,
  signal,
} from '@angular/core';
import { NoahMenuStateService } from '../menu/menu-state.service';
import type { NoahSelectOption } from '../select/select.component';

@Component({
  selector: 'noah-suggest-menu',
  standalone: true,
  templateUrl: './suggest-menu.component.html',
  styleUrl: './suggest-menu.component.scss',
})
export class NoahSuggestMenuComponent implements AfterViewInit, OnDestroy {
  @Input() options: readonly NoahSelectOption[] = [];
  @Input() value = '';
  @Input() values: readonly string[] = [];
  @Input() triggerLabel = '';
  @Input() placeholder = '搜尋';
  @Input() searchPlaceholder = '';
  @Input() createLabel = '建立';
  @Input() variant: 'control' | 'tag' | 'inline' = 'control';
  @Input() icon: 'none' | 'tag' | 'person' = 'none';
  @Input({ transform: booleanAttribute }) iconOnly = false;
  @Input({ transform: booleanAttribute }) searchable = false;
  @Input({ transform: booleanAttribute }) creatable = false;
  @Input({ transform: booleanAttribute }) multiple = false;
  @Input({ transform: booleanAttribute }) disabled = false;
  @Output() readonly valueChange = new EventEmitter<string>();
  @Output() readonly valuesChange = new EventEmitter<string[]>();

  @ViewChild('trigger') private triggerRef?: ElementRef<HTMLButtonElement>;
  @ViewChild('panel') private panelRef?: ElementRef<HTMLElement>;

  readonly open = signal(false);
  readonly query = signal('');
  panelTop = '0px';
  panelLeft = '0px';
  panelMinWidth = '12rem';
  panelMaxHeight = '15rem';
  private panelAttached = false;

  constructor(
    private readonly host: ElementRef<HTMLElement>,
    private readonly menuState: NoahMenuStateService,
  ) {}

  get isPersonLayout(): boolean {
    return this.icon === 'person' && this.variant === 'control' && !this.iconOnly;
  }

  get selectedValues(): readonly string[] {
    if (this.multiple) return this.values;
    return this.value ? [this.value] : [];
  }

  get currentLabel(): string {
    if (this.triggerLabel) return this.triggerLabel;
    if (this.multiple) {
      if (this.values.length === 0) return this.placeholder;
      return this.values.map((value) => this.labelFor(value)).join('、');
    }
    return this.labelFor(this.value) || this.placeholder;
  }

  get showInlineValues(): boolean {
    return this.multiple && this.variant === 'inline' && this.values.length > 0;
  }

  labelFor(value: string): string {
    if (!value) return '';
    return this.options.find((option) => option.value === value)?.label ?? value;
  }

  initialFor(label: string): string {
    const trimmed = label.trim();
    return trimmed ? trimmed.slice(0, 1).toUpperCase() : '?';
  }

  get searchInputPlaceholder(): string {
    return this.searchPlaceholder || (this.multiple || this.searchable ? '搜尋' : this.placeholder);
  }

  filteredOptions(): readonly NoahSelectOption[] {
    const query = this.query().trim().toLocaleLowerCase('zh-Hant');
    if (!query) return this.options;
    return this.options.filter((option) =>
      option.label.toLocaleLowerCase('zh-Hant').includes(query)
      || option.value.toLocaleLowerCase('zh-Hant').includes(query)
      || (option.description ?? '').toLocaleLowerCase('zh-Hant').includes(query));
  }

  isSelected(value: string): boolean {
    return this.multiple ? this.values.includes(value) : this.value === value;
  }

  canCreate(): boolean {
    if (!this.creatable) return false;
    const query = this.query().trim();
    if (!query) return false;
    return !this.options.some((option) =>
      option.label === query || option.value === query);
  }

  ngAfterViewInit(): void {
    this.attachPanelToBody();
  }

  toggle(): void {
    if (this.disabled) return;
    if (this.open()) {
      this.closeMenu();
      return;
    }
    this.menuState.open(this, () => this.closeMenu());
    this.query.set('');
    this.attachPanelToBody();
    this.open.set(true);
    queueMicrotask(() => {
      this.positionPanel();
      const input = this.panelRef?.nativeElement.querySelector('input[type="search"]');
      if (input instanceof HTMLInputElement) input.focus();
    });
    document.addEventListener('pointerdown', this.onOutsidePointer, true);
    document.addEventListener('scroll', this.onViewportChange, true);
  }

  choose(value: string): void {
    if (this.disabled || !value) return;
    if (this.multiple) {
      this.toggleValue(value);
      return;
    }
    this.valueChange.emit(value);
    this.closeMenu();
  }

  createFromQuery(): void {
    const query = this.query().trim();
    if (!this.canCreate() || !query) return;
    if (this.multiple) {
      this.toggleValue(query);
      this.query.set('');
      return;
    }
    this.valueChange.emit(query);
    this.closeMenu();
  }

  submitSearch(): void {
    const matched = this.filteredOptions();
    if (matched.length === 1) {
      this.choose(matched[0].value);
      return;
    }
    if (this.canCreate()) this.createFromQuery();
  }

  updateQuery(event: Event): void {
    const target = event.target;
    this.query.set(target instanceof HTMLInputElement ? target.value : '');
    queueMicrotask(() => this.positionPanel());
  }

  ngOnDestroy(): void {
    this.closeMenu();
    this.detachPanelFromBody();
  }

  @HostListener('window:resize')
  repositionOpenMenu(): void {
    if (!this.open()) return;
    this.positionPanel();
  }

  @HostListener('document:keydown.escape')
  closeFromKeyboard(): void {
    if (!this.open()) return;
    this.closeMenu();
  }

  private toggleValue(value: string): void {
    const next = this.values.includes(value)
      ? this.values.filter((current) => current !== value)
      : [...this.values, value];
    this.valuesChange.emit([...next]);
  }

  private attachPanelToBody(): void {
    const panel = this.panelRef?.nativeElement;
    if (!panel || this.panelAttached) return;
    document.body.appendChild(panel);
    this.panelAttached = true;
  }

  private detachPanelFromBody(): void {
    const panel = this.panelRef?.nativeElement;
    if (!panel || !this.panelAttached) return;
    panel.remove();
    this.panelAttached = false;
  }

  private positionPanel(): void {
    const trigger = this.triggerRef?.nativeElement;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const minWidth = this.isPersonLayout ? 280 : 192;
    const rowHeight = this.isPersonLayout ? 44 : 32;
    const width = Math.max(rect.width, minWidth);
    const estimated = Math.min(320, 48 + Math.max(this.filteredOptions().length + (this.canCreate() ? 1 : 0), 1) * rowHeight);
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUp = spaceBelow < estimated && rect.top > spaceBelow;
    this.panelMinWidth = `${width}px`;
    this.panelMaxHeight = `${Math.min(320, Math.max(96, openUp ? rect.top - 8 : spaceBelow - 8))}px`;
    this.panelLeft = `${Math.min(rect.left, window.innerWidth - width - 8)}px`;
    this.panelTop = openUp
      ? `${Math.max(8, rect.top - estimated)}px`
      : `${rect.bottom + 4}px`;
  }

  private readonly onOutsidePointer = (event: PointerEvent): void => {
    if (!this.open()) return;
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (this.host.nativeElement.contains(target)) return;
    if (this.panelRef?.nativeElement.contains(target)) return;
    this.closeMenu();
  };

  private readonly onViewportChange = (): void => {
    if (!this.open()) return;
    this.positionPanel();
  };

  private closeMenu(): void {
    if (!this.open()) return;
    this.open.set(false);
    this.query.set('');
    document.removeEventListener('pointerdown', this.onOutsidePointer, true);
    document.removeEventListener('scroll', this.onViewportChange, true);
    this.menuState.close(this);
  }
}
