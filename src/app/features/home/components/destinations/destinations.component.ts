import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { Destination } from '../../../../core/models';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [CommonModule, TranslocoModule, SectionHeaderComponent],
  templateUrl: './destinations.component.html',
  styleUrls: ['./destinations.component.scss'],
})
export class DestinationsComponent implements OnInit {
  destinations: Destination[] = [];

  ngOnInit(): void {
    // TODO: substituir por chamada à API
    this.destinations = [
      {
        id: '1',
        name: 'Florianópolis',
        country: 'Brasil',
        imageUrl: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=900&q=80',
        description: '',
        beachCount: 42,
        attractionCount: 280,
        featured: true,
      },
      {
        id: '2',
        name: 'Natal',
        country: 'Brasil',
        imageUrl: 'https://images.unsplash.com/photo-1518639192441-8fce0a366e2e?w=600&q=80',
        description: '',
        beachCount: 28,
        attractionCount: 150,
      },
      {
        id: '3',
        name: 'Fernando de Noronha',
        country: 'Brasil',
        imageUrl: 'https://images.unsplash.com/photo-1570854703709-3efd99c8a69a?w=600&q=80',
        description: '',
        beachCount: 17,
        attractionCount: 90,
      },
      {
        id: '4',
        name: 'Salvador',
        country: 'Brasil',
        imageUrl: 'https://images.unsplash.com/photo-1598977054078-702e8b67d1eb?w=600&q=80',
        description: '',
        beachCount: 35,
        attractionCount: 320,
      },
      {
        id: '5',
        name: 'Jericoacoara',
        country: 'Brasil',
        imageUrl: 'https://images.unsplash.com/photo-1504214208698-ea1916a2195a?w=600&q=80',
        description: '',
        beachCount: 12,
        attractionCount: 60,
      },
    ];
  }
}