import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService, UserWithTenants } from '../../../core/services/user.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  users: UserWithTenants[] = [];
  isLoading = true;
  showAddModal = false;
  addUserForm: FormGroup;

  constructor(private userService: UserService, private fb: FormBuilder) {
    this.addUserForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      platformAdmin: [false]
    });
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.userService.getUsersWithTenants().subscribe({
      next: (data) => {
        this.users = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar usuários:', err);
        this.isLoading = false;
      }
    });
  }

  openAddUserModal(): void {
    this.showAddModal = true;
  }

  closeModal(): void {
    this.showAddModal = false;
    this.addUserForm.reset();
  }

  addUser(): void {
    if (this.addUserForm.valid) {
      this.userService.addUser(this.addUserForm.value).subscribe({
        next: () => {
          this.loadUsers();
          this.closeModal();
        },
        error: (err) => console.error('Erro ao adicionar usuário:', err)
      });
    }
  }

  toggleAdminRole(user: UserWithTenants): void {
    const newRole = user.platformAdmin ? 'USER' : 'ADMIN';
    this.userService.updateUserRole(user.id, newRole).subscribe({
      next: () => this.loadUsers(),
      error: (err) => console.error('Erro ao alterar role:', err)
    });
  }

  toggleUserStatus(user: UserWithTenants): void {
    this.userService.toggleUserStatus(user.id, !user.active).subscribe({
      next: () => this.loadUsers(),
      error: (err) => console.error('Erro ao alterar status:', err)
    });
  }

  deleteUser(user: UserWithTenants): void {
    if (!confirm(`Deletar usuário ${user.email}? Esta ação é irreversível.`)) return;
    this.userService.deleteUser(user.id).subscribe({
      next: () => this.loadUsers(),
      error: (err) => console.error('Erro ao deletar usuário:', err)
    });
  }

  resendVerification(user: UserWithTenants): void {
    this.userService.resendVerification(user.id).subscribe({
      next: () => alert(`Email de verificação reenviado para ${user.email}`),
      error: (err) => console.error('Erro ao reenviar verificação:', err)
    });
  }
}