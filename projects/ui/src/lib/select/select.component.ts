import {
  AfterViewInit,
  booleanAttribute,
  Component,
  ElementRef,
  EventEmitter,
  forwardRef,
  HostListener,
  Input,
  OnDestroy,
  Output,
  signal,
  ViewChild,
} from '@angular/core';
import type { ControlValueAccessor } from '@angular/forms';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { NoahMenuStateService } from '../menu/menu-state.service';

let nextId = 0;

export interface NoahSelectOption {
  value: string;
  label: string;
  description?: string;
}

@Component({
  selector: 'noah-select',
  standalone: true,
  templateUrl: './select.component.html',
  styleUrl: './select.component.scss',
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => NoahSelectComponent),
    multi: true,
  }],
})
export class NoahSelectComponent implements AfterViewInit, ControlValueAccessor, OnDestroy {
  @Input() label = '';
  @Input() hint = '';
  @Input() errorMessage = '';
  @Input() placeholder = '請選擇';
  @Input() emptyLabel = '';
  @Input() options: readonly NoahSelectOption[] = [];
  @Input({ transform: booleanAttribute }) required = false;
  @Input({ transform: booleanAttribute }) disabled = false;
  @Output() readonly valueChange = new EventEmitter<string>();

  @ViewChild('trigger') private triggerRef?: ElementRef<HTMLButtonElement>;
  @ViewChild('panel') private panelRef?: ElementRef<HTMLElement>;

  readonly controlId = `noah-select-${nextId++}`;
  readonly labelId = `${this.controlId}-label`;
  readonly valueId = `${this.controlId}-value`;
  readonly errorId = `${this.controlId}-error`;
  readonly open = signal(false);
  panelTop = '0px';
  panelLeft = '0px';
  panelWidth = '12rem';
  panelMaxHeight = '15rem';

  private current = '';
  private formDisabled = false;
  private panelAttached = false;
  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  constructor(
    private readonly host: ElementRef<HTMLElement>,
    private readonly menuState: NoahMenuStateService,
  ) {}

  @Input()
  set value(next: string | null) {
    this.current = next ?? '';
  }

  get value(): string {
    return this.current;
  }

  get isDisabled(): boolean {
    return this.disabled || this.formDisabled;
  }

  get choices(): readonly NoahSelectOption[] {
    if (!this.emptyLabel) return this.options;
    return [{ value: '', label: this.emptyLabel }, ...this.options.filter((option) => option.value !== '')];
  }

  get currentLabel(): string {
    return this.choices.find((option) => option.value === this.value)?.label ?? this.placeholder;
  }

  ngAfterViewInit(): void {
    this.attachPanelToBody();
  }

  toggle(): void {
    if (this.isDisabled) return;
    if (this.open()) {
      this.closeMenu();
      this.onTouched();
      return;
    }
    this.menuState.open(this, () => this.closeMenu());
    this.attachPanelToBody();
    this.open.set(true);
    queueMicrotask(() => this.positionPanel());
    document.addEventListener('pointerdown', this.onOutsidePointer, true);
    document.addEventListener('scroll', this.onViewportChange, true);
  }

  choose(value: string): void {
    if (this.isDisabled) return;
    this.current = value;
    this.valueChange.emit(value);
    this.onChange(value);
    this.onTouched();
    this.closeMenu();
  }

  writeValue(value: string | null): void {
    this.current = value ?? '';
  }

  registerOnChange(onChange: (value: string) => void): void {
    this.onChange = onChange;
  }

  registerOnTouched(onTouched: () => void): void {
    this.onTouched = onTouched;
  }

  setDisabledState(disabled: boolean): void {
    this.formDisabled = disabled;
    if (disabled) this.closeMenu();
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
    this.onTouched();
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
    const width = Math.max(rect.width, 160);
    const estimated = Math.min(240, Math.max(this.choices.length, 1) * 40);
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUp = spaceBelow < estimated && rect.top > spaceBelow;
    this.panelWidth = `${width}px`;
    this.panelMaxHeight = `${Math.min(240, Math.max(96, openUp ? rect.top - 8 : spaceBelow - 8))}px`;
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
    this.onTouched();
  };

  private readonly onViewportChange = (): void => {
    if (!this.open()) return;
    this.positionPanel();
  };

  private closeMenu(): void {
    if (!this.open()) return;
    this.open.set(false);
    document.removeEventListener('pointerdown', this.onOutsidePointer, true);
    document.removeEventListener('scroll', this.onViewportChange, true);
    this.menuState.close(this);
  }
}
