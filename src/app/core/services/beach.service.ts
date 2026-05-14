import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Beach } from '../models';
import { environment } from '../../../environments/environment';

/**
 * Pagination query parameters shared by all list endpoints.
 */
export interface PaginationParams {
  /** Zero-based page index (defaults to 0). */
  page?: number;
  /** Maximum records per page (defaults to server-side limit). */
  limit?: number;
  /** Sort order for the result set. */
  sort?: 'rating' | 'name' | 'newest';
}

/**
 * Extends {@link PaginationParams} with domain-specific filters for beach queries.
 */
export interface BeachFilters extends PaginationParams {
  /** When `true`, returns only featured/highlighted beaches. */
  featured?: boolean;
  /** Filter by activity category slug (e.g. "Surf", "Mergulho"). */
  category?: string;
  /** Minimum acceptable star rating (0–5). */
  minRating?: number;
  /** Full-text search term matched against name and description. */
  search?: string;
}

/**
 * Generic paginated response envelope returned by list endpoints.
 * @template T  Type of each item in the `data` array.
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

/**
 * Service responsible for all beach-related API communication.
 *
 * Endpoints consumed:
 * - `GET  /beaches`          — paginated, filterable list
 * - `GET  /beaches/:id`      — single beach by ID
 * - `GET  /beaches?featured` — featured beaches shortcut
 *
 * Falls back to static data in components when the API is unreachable.
 */
@Injectable({
  providedIn: 'root',
})
export class BeachService {
  private readonly apiUrl = `${environment.apiUrl}/beaches`;

  constructor(private readonly http: HttpClient) {}

  /**
   * Fetches a paginated, optionally filtered list of beaches.
   *
   * @param filters  Optional query filters; all properties are optional.
   * @returns        Observable that emits once and completes.
   */
  getBeaches(filters?: BeachFilters): Observable<PaginatedResponse<Beach>> {
    let params = new HttpParams();

    if (filters?.page !== undefined) params = params.set('page', filters.page);
    if (filters?.limit)              params = params.set('limit', filters.limit);
    if (filters?.sort)               params = params.set('sort', filters.sort);
    if (filters?.featured !== undefined) params = params.set('featured', filters.featured);
    if (filters?.category)           params = params.set('category', filters.category);
    if (filters?.minRating)          params = params.set('minRating', filters.minRating);
    if (filters?.search)             params = params.set('search', filters.search);

    return this.http.get<PaginatedResponse<Beach>>(this.apiUrl, { params });
  }

  /**
   * Fetches a single beach by its UUID.
   *
   * @param id  Backend UUID of the beach.
   */
  getBeachById(id: string): Observable<Beach> {
    return this.http.get<Beach>(`${this.apiUrl}/${id}`);
  }

  /**
   * Convenience wrapper that fetches beaches filtered to a single category.
   *
   * @param category  Category slug (e.g. "Surf").
   * @param filters   Optional additional pagination/sort parameters.
   */
  getBeachesByCategory(
    category: string,
    filters?: PaginationParams,
  ): Observable<PaginatedResponse<Beach>> {
    return this.getBeaches({ ...filters, category });
  }

  /**
   * Fetches the `featured` beach collection used by the homepage carousel.
   *
   * @param limit  Maximum number of featured beaches to return (default: 6).
   */
  getFeaturedBeaches(limit = 6): Observable<PaginatedResponse<Beach>> {
    return this.getBeaches({ featured: true, limit });
  }
}
