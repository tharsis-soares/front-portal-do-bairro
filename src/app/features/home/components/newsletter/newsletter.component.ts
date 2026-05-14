import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './newsletter.component.html',
  styleUrls: ['./newsletter.component.scss'],
})
export class NewsletterComponent {
  stats = [
    { number: '248',  label: 'Praias cadastradas' },
    { number: '1.2k', label: 'Restaurantes' },
    { number: '560+', label: 'Atividades' },
  ];
}