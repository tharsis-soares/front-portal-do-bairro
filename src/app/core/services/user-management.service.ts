import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  UserListItem,
  Page,
  InviteUserRequest,
  UpdateRoleRequest,
  UpdateStatusRequest,
} from '../models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UserManagementService {
  private readonly readBase = `${environment.apiUrl}/users`;
  private readonly base = `${environment.apiUrl}/users/admin/users`;

  constructor(private http: HttpClient) {}

  listUsers(params: {
    page?: number;
    size?: number;
    search?: string;
    role?: string;
  }): Observable<Page<UserListItem>> {
    let q = new HttpParams()
      .set('page', params.page ?? 0)
      .set('size', params.size ?? 20);

    if (params.search) q = q.set('search', params.search);
    if (params.role) q = q.set('role', params.role);

    return this.http.get<Page<UserListItem>>(this.readBase, { params: q, withCredentials: true });
  }

  listUsersWithTenants(): Observable<UserListItem[]> {
    return this.http.get<UserListItem[]>(`${this.readBase}/with-tenants`, { withCredentials: true });
  }

  getUser(userId: string): Observable<UserListItem> {
    return this.http.get<UserListItem>(`${this.readBase}/${userId}`, { withCredentials: true });
  }

  createUser(body: InviteUserRequest): Observable<UserListItem> {
    return this.http.post<UserListItem>(this.base, body, { withCredentials: true });
  }

  updateRole(userId: string, body: UpdateRoleRequest): Observable<UserListItem> {
    return this.http.put<UserListItem>(`${this.base}/${userId}/role`, body, {
      withCredentials: true,
    });
  }

  updateStatus(userId: string, body: UpdateStatusRequest): Observable<UserListItem> {
    return this.http.patch<UserListItem>(`${this.base}/${userId}/status`, body, {
      withCredentials: true,
    });
  }

  deleteUser(userId: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${userId}`, { withCredentials: true });
  }

  resendVerification(userId: string): Observable<void> {
    return this.http.post<void>(`${this.base}/${userId}/resend-verification`, {}, {
      withCredentials: true,
    });
  }
}
