import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export interface AnalyticsEvent {
  eventType: 'impression' | 'click' | 'view' | 'conversion';
  bannerId?: string;
  beachId?: string;
  timestamp: number;
  userAgent?: string;
  source?: string;
  metadata?: Record<string, any>;
}

@Injectable({
  providedIn: 'root',
})
export class AnalyticsService {
  private apiUrl = `${environment.apiUrl}/analytics`;

  constructor(private http: HttpClient) {}

  track(event: Omit<AnalyticsEvent, 'timestamp'>): void {
    if (!environment.analyticsEnabled) {
      return;
    }

    const fullEvent: AnalyticsEvent = {
      ...event,
      timestamp: Date.now(),
      userAgent: navigator.userAgent,
    };

    this.http.post(`${this.apiUrl}/track`, fullEvent).subscribe({
      error: (err) => {
        console.warn('Analytics tracking failed:', err);
      },
    });
  }

  trackBannerImpression(bannerId: string, layout?: string): void {
    this.track({
      eventType: 'impression',
      bannerId,
      source: 'banner',
      metadata: { layout },
    });
  }

  trackBannerClick(bannerId: string, link?: string): void {
    this.track({
      eventType: 'click',
      bannerId,
      source: 'banner',
      metadata: { link },
    });
  }

  trackBeachView(beachId: string): void {
    this.track({
      eventType: 'view',
      beachId,
      source: 'beach',
    });
  }
}
