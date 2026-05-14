import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

interface User {
  id: string;
  email: string;
  name?: string;
}

interface Tenant {
  id: string;
  name: string;
  slug: string;
  active: boolean;
  description?: string;
  subscriptionPlan?: string;
}

interface UserWithTenants extends User {
  tenants: { id: string; name: string; role: string }[];
}

@Component({
  selector: 'app-user-tenant',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './user-tenant.component.html',
  styleUrls: ['./user-tenant.component.css']
})
export class UserTenantComponent implements OnInit {
  assignForm: FormGroup;
  users: User[] = [];
  tenants: Tenant[] = [];
  usersWithTenants: UserWithTenants[] = [];
  searchTerm: string = '';
  isLoading = false;
  successMessage = '';
  errorMessage = '';

  // Modal properties
  showModal = false;
  selectedUser: UserWithTenants | null = null;
  selectedTenantId: string = '';
  selectedRole: string = 'USER';
  availableTenantsForUser: Tenant[] = [];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {
    this.assignForm = this.fb.group({
      userId: ['', Validators.required],
      tenantId: ['', Validators.required],
      role: ['USER', Validators.required]
    });
  }

  ngOnInit() {
    this.loadAllData();
  }

  loadAllData() {
    this.isLoading = true;
    this.loadUsers();
    this.loadTenants();
    this.loadUsersWithTenants();
  }

  loadUsers() {
    this.http.get<User[]>(`${environment.apiUrl}/users`).subscribe({
      next: (data) => {
        this.users = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading users', err);
        this.errorMessage = 'Erro ao carregar usuários';
        this.isLoading = false;
      }
    });
  }

  loadTenants() {
    this.http.get<Tenant[]>(`${environment.apiUrl}/tenants`).subscribe({
      next: (data) => {
        this.tenants = data;
      },
      error: (err) => console.error('Error loading tenants', err)
    });
  }

  loadUsersWithTenants() {
    this.http.get<UserWithTenants[]>(`${environment.apiUrl}/users/with-tenants`).subscribe({
      next: (data) => {
        this.usersWithTenants = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading users with tenants', err);
        this.isLoading = false;
      }
    });
  }

  get filteredUsers(): UserWithTenants[] {
    if (!this.searchTerm) return this.usersWithTenants;
    const term = this.searchTerm.toLowerCase();
    return this.usersWithTenants.filter(user =>
      user.email.toLowerCase().includes(term) ||
      (user.name && user.name.toLowerCase().includes(term))
    );
  }

  assignUserToTenant() {
    if (this.assignForm.invalid) return;

    this.isLoading = true;
    const { userId, tenantId, role } = this.assignForm.value;

    this.http.post(`${environment.apiUrl}/users/${userId}/tenants/${tenantId}?role=${role}`, {})
      .subscribe({
        next: () => {
          this.successMessage = 'Usuário adicionado ao tenant com sucesso!';
          this.loadUsersWithTenants();
          this.assignForm.reset();
          this.isLoading = false;
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Erro ao adicionar usuário';
          this.isLoading = false;
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
  }

  removeUserFromTenant(userId: string, tenantId: string) {
    if (confirm('Remover este usuário do tenant?')) {
      this.http.delete(`${environment.apiUrl}/users/${userId}/tenants/${tenantId}`).subscribe({
        next: () => {
          this.successMessage = 'Usuário removido do tenant!';
          this.loadUsersWithTenants();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Erro ao remover usuário';
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
    }
  }

  loadUserTenants(userId: string) {
    this.http.get(`${environment.apiUrl}/users/${userId}/tenants`).subscribe({
      next: (data) => {
        console.log('User tenants:', data);
        alert(JSON.stringify(data, null, 2));
      },
      error: (err) => console.error(err)
    });
  }

  openAssignModal(user: UserWithTenants) {
    this.selectedUser = user;
    this.selectedTenantId = '';
    this.selectedRole = 'USER';

    // Filtrar tenants que o usuário já não tem
    const userTenantIds = user.tenants?.map(t => t.id) || [];
    this.availableTenantsForUser = this.tenants.filter(t => !userTenantIds.includes(t.id));

    this.showModal = true;
  }

  assignFromModal() {
    if (!this.selectedUser || !this.selectedTenantId) return;

    this.http.post(`${environment.apiUrl}/users/${this.selectedUser.id}/tenants/${this.selectedTenantId}?role=${this.selectedRole}`, {})
      .subscribe({
        next: () => {
          this.successMessage = `Usuário adicionado ao tenant!`;
          this.loadUsersWithTenants();
          this.closeModal();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Erro ao adicionar';
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
  }

  clearForm() {
    this.assignForm.reset({ role: 'USER' });
    this.successMessage = '';
    this.errorMessage = '';
  }

  closeModal() {
    this.showModal = false;
    this.selectedUser = null;
    this.selectedTenantId = '';
  }

  closeModalOnBackdrop(event: MouseEvent) {
    if ((event.target as HTMLElement).classList.contains('modal')) {
      this.closeModal();
    }
  }
}