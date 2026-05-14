import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BeachCardComponent } from './beach-card.component';
import { Beach } from '../../../core/models';

const MOCK_BEACH: Beach = {
  id: '1',
  name: 'Praia da Ferrugem',
  description: 'Praia icônica de Garopaba com ondas perfeitas para surf.',
  location: 'Garopaba, SC',
  imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400',
  category: 'Surf',
  rating: 5,
  featured: true,
  badgeText: 'Em alta',
  badgeColor: '#E8644A',
  price: 'Grátis',
  condition: 'Excelente',
  waveInfo: '1.5–2m',
};

describe('BeachCardComponent', () => {
  let component: BeachCardComponent;
  let fixture: ComponentFixture<BeachCardComponent>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeachCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BeachCardComponent);
    component = fixture.componentInstance;
    component.beach = MOCK_BEACH;
    fixture.detectChanges();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the beach name', () => {
    expect(compiled.querySelector('.card-title')?.textContent?.trim())
      .toBe('Praia da Ferrugem');
  });

  it('should render the location', () => {
    expect(compiled.querySelector('.card-location')?.textContent)
      .toContain('Garopaba, SC');
  });

  it('should render the category label', () => {
    expect(compiled.querySelector('.card-category')?.textContent?.trim())
      .toBe('Surf');
  });

  it('should display badge when badgeText is provided', () => {
    const badge = compiled.querySelector('.card-badge');
    expect(badge).withContext('badge element should exist').toBeTruthy();
    expect(badge?.textContent?.trim()).toBe('Em alta');
  });

  it('should NOT render badge when badgeText is absent', () => {
    component.beach = { ...MOCK_BEACH, badgeText: undefined };
    fixture.detectChanges();
    expect(compiled.querySelector('.card-badge'))
      .withContext('badge should be hidden when no badgeText').toBeNull();
  });

  it('should display wave info overlay when waveInfo is provided', () => {
    const wave = compiled.querySelector('.card-wave');
    expect(wave).toBeTruthy();
    expect(wave?.textContent).toContain('1.5–2m');
  });

  it('should NOT render wave overlay when waveInfo is absent', () => {
    component.beach = { ...MOCK_BEACH, waveInfo: undefined };
    fixture.detectChanges();
    expect(compiled.querySelector('.card-wave')).toBeNull();
  });

  it('should render 5 star elements for a 5-star beach', () => {
    const stars = compiled.querySelectorAll('.star');
    expect(stars.length).toBe(5);
  });

  it('should mark filled stars correctly', () => {
    // 5-star beach: all stars should be filled (no --empty modifier)
    const emptyStars = compiled.querySelectorAll('.star--empty');
    expect(emptyStars.length).toBe(0);
  });

  it('should mark empty stars for a 3-star beach', () => {
    component.beach = { ...MOCK_BEACH, rating: 3 };
    fixture.detectChanges();
    const emptyStars = compiled.querySelectorAll('.star--empty');
    expect(emptyStars.length).toBe(2);
  });
});
