import { Injectable } from '@angular/core';

/** Internal cache record that pairs a value with its TTL metadata. */
interface CacheEntry<T> {
  data: T;
  /** Unix timestamp (ms) of when the entry was stored. */
  timestamp: number;
  /** Time-to-live in milliseconds. */
  ttl: number;
}

/**
 * Lightweight in-memory TTL cache used to reduce redundant HTTP requests.
 *
 * Used by:
 * - {@link BannerService}  — caches banner lists per layout.
 * - Any component that calls `has()` before fetching to avoid request storms.
 *
 * Cache is process-scoped (cleared on full page reload). No persistent storage
 * is involved — for persistence use `localStorage` directly.
 *
 * @example
 * ```typescript
 * const KEY = 'banners:hero';
 * const TTL = 5 * 60 * 1000; // 5 minutes
 *
 * if (this.cache.has(KEY)) {
 *   return of(this.cache.get<Banner[]>(KEY)!);
 * }
 * return this.http.get<Banner[]>(url).pipe(
 *   tap(data => this.cache.set(KEY, data, TTL)),
 * );
 * ```
 */
@Injectable({
  providedIn: 'root',
})
export class CacheService {
  private readonly cache = new Map<string, CacheEntry<unknown>>();

  /**
   * Stores a value under `key` for `ttl` milliseconds.
   * Overwrites any previously stored entry for the same key.
   *
   * @param key   Unique string key.
   * @param data  Value to cache (any serialisable type).
   * @param ttl   Time-to-live in milliseconds.
   */
  set<T>(key: string, data: T, ttl: number): void {
    this.cache.set(key, { data, timestamp: Date.now(), ttl });
  }

  /**
   * Retrieves a cached value if it exists and has not yet expired.
   *
   * Expired entries are evicted on access (lazy eviction).
   *
   * @param key  Key used when calling {@link set}.
   * @returns    The cached value, or `null` if missing or expired.
   */
  get<T>(key: string): T | null {
    const entry = this.cache.get(key) as CacheEntry<T> | undefined;

    if (!entry) return null;

    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return null;
    }

    return entry.data;
  }

  /**
   * Checks whether a non-expired entry exists for `key`.
   *
   * Like {@link get}, this evicts expired entries on access.
   *
   * @param key  Key to check.
   * @returns    `true` if a live entry exists.
   */
  has(key: string): boolean {
    const entry = this.cache.get(key);

    if (!entry) return false;

    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return false;
    }

    return true;
  }

  /**
   * Removes one or all cache entries.
   *
   * @param key  When provided, removes only that entry; otherwise flushes everything.
   */
  clear(key?: string): void {
    if (key) {
      this.cache.delete(key);
    } else {
      this.cache.clear();
    }
  }
}
