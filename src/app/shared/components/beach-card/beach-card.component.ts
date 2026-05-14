import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Beach } from '../../../core/models';
import { StarsPipe } from '../../pipes/stars.pipe';

@Component({
  selector: 'app-beach-card',
  standalone: true,
  imports: [CommonModule, StarsPipe],
  templateUrl: './beach-card.component.html',
  styleUrls: ['./beach-card.component.scss'],
})
export class BeachCardComponent {
  @Input() beach!: Beach;
}
