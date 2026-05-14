import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { BeachService } from '../../../../core/services/beach.service';
import { Beach } from '../../../../core/models';
import { BeachCardComponent } from '../../../../shared/components/beach-card/beach-card.component';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';
import { SkeletonLoaderComponent } from '../../../../shared/components/skeleton-loader/skeleton-loader.component';

const STATIC_BEACHES: Beach[] = [
  {
    id: '1',
    name: 'Praia do Rosa',
    description: 'Imbituba, SC',
    location: 'Imbituba, SC',
    imageUrl: 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=600&q=80',
    category: 'Praia Natural',
    rating: 5,
    featured: true,
    badgeText: '⭐ Destaque',
    badgeColor: '#E8644A',
    price: 'Grátis',
    condition: 'Excelente',
    waveInfo: '🌊 1.8m',
  },
  {
    id: '2',
    name: 'Praia de Pipa',
    description: 'Tibau do Sul, RN',
    location: 'Tibau do Sul, RN',
    imageUrl: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&q=80',
    category: 'Surf & Aventura',
    rating: 5,
    featured: false,
    badgeText: '🏄 Surf',
    badgeColor: '#1A9EA5',
    price: 'Grátis',
    condition: 'Ótima',
    waveInfo: '🌊 2.2m',
  },
  {
    id: '3',
    name: 'Praia do Forno',
    description: 'Arraial do Cabo, RJ',
    location: 'Arraial do Cabo, RJ',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',
    category: 'Mergulho & Snorkel',
    rating: 4,
    featured: false,
    badgeText: '🤿 Mergulho',
    badgeColor: '#7B2D8B',
    price: 'Grátis',
    condition: 'Boa',
    waveInfo: '🌊 0.8m',
  },
  {
    id: '4',
    name: 'Jericoacoara',
    description: 'Jijoca, CE',
    location: 'Jijoca, CE',
    imageUrl: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=600&q=80',
    category: 'Kite & Windsurf',
    rating: 5,
    featured: false,
    badgeText: '🔥 Oferta',
    badgeColor: '#E8644A',
    price: 'R$ 120 / atividade',
    condition: 'Excelente',
    waveInfo: '🌬️ 22 km/h',
  },
];

@Component({
  selector: 'app-hot-beaches',
  standalone: true,
  imports: [CommonModule, TranslocoModule, BeachCardComponent, SectionHeaderComponent, SkeletonLoaderComponent],
  templateUrl: './hot-beaches.component.html',
  styleUrls: ['./hot-beaches.component.scss'],
})
export class HotBeachesComponent implements OnInit {
  beaches: Beach[] = [];
  loading = true;

  constructor(private beachService: BeachService) {}

  ngOnInit(): void {
    this.beachService.getFeaturedBeaches().subscribe({
      next: (data) => {
        this.beaches = data.data.length ? data.data : STATIC_BEACHES;
        this.loading = false;
      },
      error: () => {
        this.beaches = STATIC_BEACHES;
        this.loading = false;
      },
    });
  }
}
