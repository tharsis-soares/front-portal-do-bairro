import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from './components/hero/hero.component';
import { HotBeachesComponent } from './components/hot-beaches/hot-beaches.component';
import { CategoriesComponent } from './components/categories/categories.component';
import { DestinationsComponent } from './components/destinations/destinations.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { PromoBannerComponent } from './components/promo-banner/promo-banner.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    HotBeachesComponent,
    CategoriesComponent,
    DestinationsComponent,
    TestimonialsComponent,
    PromoBannerComponent,
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {}