import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.scss'],
})
export class TestimonialsComponent {
  stats = [
    { number: '248',  label: 'Praias cadastradas' },
    { number: '1.2k', label: 'Restaurantes' },
    { number: '560+', label: 'Atividades' },
  ];
}