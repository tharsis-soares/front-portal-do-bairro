import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs/internal/Observable';
import { Tenant } from '../../features/admin/admin.component';

const STORAGE_KEY = 'bs_tenant_slug';
// TODO: replace with a real tenant picker backed by GET /api/v1/tenants/mine
const DEFAULT_SLUG = 'demo-beach';
export interface CreateTenantRequest {
  name: string;
  slug: string;
  description?: string;
  subscriptionPlan: 'FREE' | 'BASIC' | 'PREMIUM' | 'ENTERPRISE';
}

export interface TenantInfo {
  id: string;
  name: string;
  slug: string;
  description: string;
  active: boolean;
  subscriptionPlan: string;
}
export interface TenantResponse {
  id: string;
  name: string;
  slug: string;
  subscriptionPlan: string;
}
@Injectable({ providedIn: 'root' })
export class TenantService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/tenants`;

  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly slug = signal<string>(this.loadSlug());

  getSlug(): string {
    return this.slug();
  }

  setSlug(slug: string): void {
    this.slug.set(slug);
    if (this.isBrowser) {
      localStorage.setItem(STORAGE_KEY, slug);
    }
  }

  private loadSlug(): string {
    if (!isPlatformBrowser(this.platformId)) return DEFAULT_SLUG;
    return localStorage.getItem(STORAGE_KEY) ?? DEFAULT_SLUG;
  }

  // Buscar tenant por slug
  getTenantBySlug(slug: string): Observable<TenantInfo> {
    return this.http.get<TenantInfo>(`${this.apiUrl}/slug/${slug}`);
  }

  // Buscar tenants do usuário logado
  getMyTenants(): Observable<TenantInfo[]> {
    return this.http.get<TenantInfo[]>(`${this.apiUrl}/mine`);
  }

  // Criar novo tenant
  createTenant(request: CreateTenantRequest): Observable<TenantResponse> {
    return this.http.post<TenantResponse>(this.apiUrl, request);
  }
  getTenants(): Observable<Tenant[]> {
  return this.http.get<Tenant[]>(this.apiUrl);
}

updateTenant(id: string, data: Partial<Tenant>): Observable<Tenant> {
  return this.http.patch<Tenant>(`${this.apiUrl}/${id}`, data);
}

disableTenant(id: string): Observable<void> {
  return this.http.patch<void>(`${this.apiUrl}/${id}/disable`, {});
}

enableTenant(id: string): Observable<void> {
  return this.http.patch<void>(`${this.apiUrl}/${id}/enable`, {});
}
}
