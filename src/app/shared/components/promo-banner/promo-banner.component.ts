import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Banner } from '../../../core/models';
import { AnalyticsService } from '../../../core/services/analytics.service';

@Component({
  selector: 'app-promo-banner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './promo-banner.component.html',
  styleUrls: ['./promo-banner.component.scss'],
})
export class PromoBannerComponent implements OnInit {
  @Input() banner!: Banner;

  constructor(private analyticsService: AnalyticsService) {}

  ngOnInit(): void {
    // Track banner impression on component load
    this.trackImpression();
  }

  trackImpression(): void {
    if (this.banner?.id) {
      this.analyticsService.trackBannerImpression(this.banner.id, this.banner.layout);
    }
  }

  onBannerClick(): void {
    if (this.banner?.id) {
      this.analyticsService.trackBannerClick(this.banner.id, this.banner.link);
    }
  }
}
