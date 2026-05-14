import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { TenantService } from '../../core/services/tenant.service';

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  description: string;
  active: boolean;
  subscriptionPlan: string;
}

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  tenants: Tenant[] = [];
  showModal = false;
  isEditing = false;
  isLoading = false;
  successMessage = '';
  errorMessage = '';
  tenantForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private tenantService: TenantService,
    private router: Router
  ) {
    this.tenantForm = this.fb.group({
      id: [''],
      name: ['', Validators.required],
      slug: ['', [Validators.required, Validators.pattern('^[a-z0-9-]+$')]],
      description: [''],
      subscriptionPlan: ['FREE', Validators.required],
      active: [true]
    });
  }

  ngOnInit(): void {
    this.loadTenants();
  }

  loadTenants(): void {
    this.tenantService.getTenants().subscribe({
      next: (data) => {
        this.tenants = data;
        console.log('Tenants loaded:', data);
      },
      error: (err) => {
        console.error('Error loading tenants', err);
        this.errorMessage = 'Failed to load tenants';
      }
    });
  }

  openTenantModal(): void {
    this.isEditing = false;
    this.tenantForm.reset({ subscriptionPlan: 'FREE', active: true });
    this.successMessage = '';
    this.errorMessage = '';
    this.showModal = true;
  }

  editTenant(tenant: Tenant): void {
    this.isEditing = true;
    this.tenantForm.patchValue(tenant);
    this.successMessage = '';
    this.errorMessage = '';
    this.showModal = true;
  }

  saveTenant(): void {
    if (this.tenantForm.invalid) return;

    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';

    const data = this.tenantForm.value;

    if (this.isEditing) {
      this.tenantService.updateTenant(data.id, data).subscribe({
        next: () => {
          this.isLoading = false;
          this.successMessage = 'Tenant updated successfully!';
          this.loadTenants();
          setTimeout(() => this.closeModal(), 1500);
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = err.error?.message || 'Error updating tenant';
        }
      });
    } else {
      this.tenantService.createTenant(data).subscribe({
        next: () => {
          this.isLoading = false;
          this.successMessage = 'Tenant created successfully!';
          this.loadTenants();
          setTimeout(() => this.closeModal(), 1500);
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = err.error?.message || 'Error creating tenant. Slug may already exist.';
        }
      });
    }
  }

  disableTenant(tenant: Tenant): void {
    if (confirm(`Disable tenant "${tenant.name}"?`)) {
      this.tenantService.disableTenant(tenant.id).subscribe({
        next: () => {
          this.loadTenants();
          this.successMessage = `Tenant "${tenant.name}" disabled`;
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (err) => {
          console.error('Error disabling tenant', err);
          this.errorMessage = 'Failed to disable tenant';
        }
      });
    }
  }

  enableTenant(tenant: Tenant): void {
    this.tenantService.enableTenant(tenant.id).subscribe({
      next: () => {
        this.loadTenants();
        this.successMessage = `Tenant "${tenant.name}" enabled`;
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        console.error('Error enabling tenant', err);
        this.errorMessage = 'Failed to enable tenant';
      }
    });
  }

  closeModal(): void {
    this.showModal = false;
    this.successMessage = '';
    this.errorMessage = '';
  }

  closeModalOnBackdrop(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal')) {
      this.closeModal();
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}