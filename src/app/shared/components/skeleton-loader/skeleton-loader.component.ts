import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skeleton-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skeleton-loader.component.html',
  styleUrls: ['./skeleton-loader.component.scss'],
})
export class SkeletonLoaderComponent {
  @Input() type: 'card' | 'text' | 'circle' | 'rectangle' = 'card';
  @Input() count: number = 1;
  @Input() width = '100%';
  @Input() height = '200px';

  get items(): number[] {
    return Array(this.count)
      .fill(0)
      .map((_, i) => i);
  }
}
