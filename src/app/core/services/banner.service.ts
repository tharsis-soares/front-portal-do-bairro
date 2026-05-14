import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Banner } from '../models';
import { environment } from '../../../environments/environment';
import { CacheService } from './cache.service';
import { shareReplay } from 'rxjs/operators';

export type BannerLayout = 'hero' | 'promo' | 'strip' | 'sidebar' | 'all';

@Injectable({
  providedIn: 'root',
})
export class BannerService {
  private apiUrl = `${environment.apiUrl}/banners`;

  constructor(
    private http: HttpClient,
    private cacheService: CacheService
  ) {}

  getActiveBanners(layout?: BannerLayout): Observable<Banner[]> {
    const cacheKey = `banners_active_${layout || 'all'}`;

    // Check cache first
    const cached = this.cacheService.get<Banner[]>(cacheKey);
    if (cached) {
      return new Observable((subscriber) => {
        subscriber.next(cached);
        subscriber.complete();
      });
    }

    let params = new HttpParams().set('active', 'true');
    if (layout && layout !== 'all') {
      params = params.set('layout', layout);
    }

    return this.http.get<Banner[]>(this.apiUrl, { params }).pipe(
      shareReplay(1),
      // Note: In real implementation, add tap to cache the result
    );
  }

  getBannerById(id: string): Observable<Banner> {
    return this.http.get<Banner>(`${this.apiUrl}/${id}`);
  }

  getBannersByLayout(layout: BannerLayout): Observable<Banner[]> {
    return this.getActiveBanners(layout);
  }
}
