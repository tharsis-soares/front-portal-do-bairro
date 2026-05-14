import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';

interface CatTab {
  id: string;
  icon: string;
}

interface CatItem {
  img: string;
  title: string;
  sub: string;
}

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, TranslocoModule, SectionHeaderComponent],
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss'],
})
export class CategoriesComponent {
  activeTab = 'restaurantes';

  tabs: CatTab[] = [
    { id: 'restaurantes', icon: '🍽️' },
    { id: 'hospedagem',   icon: '🏨' },
    { id: 'eventos',      icon: '🎉' },
    { id: 'atividades',   icon: '🏄' },
    { id: 'surf',         icon: '🤙' },
    { id: 'passeios',     icon: '⛵' },
    { id: 'trilhas',      icon: '🥾' },
  ];

  content: Record<string, CatItem[]> = {
    restaurantes: [
      { img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80', title: 'Maré Alta', sub: 'Frutos do Mar • Florianópolis, SC' },
      { img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80', title: 'Varanda do Caju', sub: 'Regional • Natal, RN' },
      { img: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=400&q=80', title: 'Ostras & Cia', sub: 'Frutos do Mar • Búzios, RJ' },
      { img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80', title: 'Sal & Brisa', sub: 'Contemporâneo • Maceió, AL' },
    ],
    hospedagem: [
      { img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80', title: 'Pousada Brisa Mar', sub: 'Pousada • Trancoso, BA' },
      { img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80', title: 'Resort Costa Verde', sub: 'Resort • Angra dos Reis, RJ' },
      { img: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&q=80', title: 'Chalés do Rosa', sub: 'Chalé • Imbituba, SC' },
      { img: 'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?w=400&q=80', title: 'Eco Village Jeri', sub: 'Eco-hospedagem • CE' },
    ],
    eventos: [
      { img: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&q=80', title: 'Festival de Surf', sub: '15 Mar • Floripa, SC' },
      { img: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=400&q=80', title: 'Sunset Music', sub: '20 Mar • Pipa, RN' },
      { img: 'https://images.unsplash.com/photo-1504680177321-2e6a879aac86?w=400&q=80', title: 'Campeonato Kite', sub: '28 Mar • Jeri, CE' },
      { img: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&q=80', title: 'Yoga na Praia', sub: 'Toda semana • Búzios, RJ' },
    ],
    atividades: [
      { img: 'https://images.unsplash.com/photo-1530870110042-98b2cb110834?w=400&q=80', title: 'Mergulho com tubarões', sub: 'Noronha, PE' },
      { img: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=400&q=80', title: 'Stand Up Paddle', sub: 'Lagoa da Conceição, SC' },
      { img: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=400&q=80', title: 'Kitesurfe', sub: 'Cumbuco, CE' },
      { img: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=400&q=80', title: 'Passeio de Caiaque', sub: 'Ilha do Mel, PR' },
    ],
    surf: [
      { img: 'https://images.unsplash.com/photo-1531722569936-825d4ebd3f8f?w=400&q=80', title: 'Escola Onda Certa', sub: 'Para iniciantes • Floripa, SC' },
      { img: 'https://images.unsplash.com/photo-1516592673884-4a382d1124c2?w=400&q=80', title: 'Surf Academy Pipa', sub: 'Todos os níveis • RN' },
      { img: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=400&q=80', title: 'Kids Surf Camp', sub: 'Crianças • Itacaré, BA' },
      { img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&q=80', title: 'Pro Surf Coaching', sub: 'Avançado • Fernando de Noronha' },
    ],
    passeios: [
      { img: 'https://images.unsplash.com/photo-1500514966906-fe245eea9344?w=400&q=80', title: 'Passeio de Escuna', sub: 'Búzios, RJ' },
      { img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&q=80', title: 'Mergulho em Recifes', sub: 'Porto de Galinhas, PE' },
      { img: 'https://images.unsplash.com/photo-1540946485063-a40da27545f8?w=400&q=80', title: 'Passeio de Barco', sub: 'Angra dos Reis, RJ' },
      { img: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=400&q=80', title: 'Dolphin Watch', sub: 'Fernando de Noronha, PE' },
    ],
    trilhas: [
      { img: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&q=80', title: 'Trilha da Restinga', sub: '4km • Fácil • Imbituba, SC' },
      { img: 'https://images.unsplash.com/photo-1465188162913-8fb5709d6d57?w=400&q=80', title: 'Serra da Capivara', sub: '12km • Difícil • PI' },
      { img: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&q=80', title: 'Morro Dois Irmãos', sub: '5km • Médio • Fernando de Noronha' },
      { img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=80', title: 'Pico do Ibituruna', sub: '8km • Difícil • Governador Valadares' },
    ],
  };

  switchTab(id: string): void {
    this.activeTab = id;
  }

  getActiveItems(): CatItem[] {
    return this.content[this.activeTab] || [];
  }
}
