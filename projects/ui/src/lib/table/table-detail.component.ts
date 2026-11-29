import { Component, Input, numberAttribute, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'tr[noahTableDetail]',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'noah-table-detail' },
  templateUrl: './table-detail.component.html',
  styleUrl: './table-detail.component.scss',
})
export class NoahTableDetailComponent {
  @Input({ required: true, transform: numberAttribute }) colspan!: number;
}
