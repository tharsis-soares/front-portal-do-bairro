import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryItem } from '../../../core/models';

@Component({
  selector: 'app-mini-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mini-card.component.html',
  styleUrls: ['./mini-card.component.scss'],
})
export class MiniCardComponent {
  @Input() item!: CategoryItem;
  @Input() isActive = false;
}
