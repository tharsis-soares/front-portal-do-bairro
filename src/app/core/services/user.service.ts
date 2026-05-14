import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface User {
  id: string;
  email: string;
  platformAdmin: boolean;
  active: boolean;
  emailVerified: boolean;
  createdAt: string;
}

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  description: string;
  active: boolean;
  subscriptionPlan: string;
}

export interface MembershipInfo {
  id: string;
  name: string;
  role: string;
}

export interface UserWithTenants {
  id: string;
  email: string;
  platformAdmin: boolean;
  tenants: MembershipInfo[];
  active: boolean;           // Adicionar
  emailVerified: boolean;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private apiUrl = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  getUsersWithTenants(): Observable<UserWithTenants[]> {
    return this.http.get<UserWithTenants[]>(`${this.apiUrl}/with-tenants`);
  }

  getUserTenants(userId: string): Observable<MembershipInfo[]> {
    return this.http.get<MembershipInfo[]>(`${this.apiUrl}/${userId}/tenants`);
  }

  addUserToTenant(userId: string, tenantId: string, role: string): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/${userId}/tenants/${tenantId}?role=${role}`, {});
  }

  removeUserFromTenant(userId: string, tenantId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${userId}/tenants/${tenantId}`);
  }

  addUser(userData: { email: string; password: string; platformAdmin: boolean }): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/admin/users`, userData);
  }

  updateUserRole(userId: string, role: string): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/admin/users/${userId}/role`, { role });
  }

  toggleUserStatus(userId: string, active: boolean): Observable<User> {
    return this.http.patch<User>(`${this.apiUrl}/admin/users/${userId}/status`, { active });
  }

  deleteUser(userId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/admin/users/${userId}`);
  }

  resendVerification(userId: string): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/admin/users/${userId}/resend-verification`, {});
  }
}