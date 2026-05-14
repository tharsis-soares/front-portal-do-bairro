import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TenantService, CreateTenantRequest } from '../../../core/services/tenant.service';

@Component({
  selector: 'app-register-tenant',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register-tenant.component.html',
  styleUrls: ['./register-tenant.component.css']
})
export class RegisterTenantComponent {
  tenantForm: FormGroup;
  isLoading = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private tenantService: TenantService,
    private router: Router
  ) {
    this.tenantForm = this.fb.group({
      name: ['', Validators.required],
      slug: ['', [Validators.required, Validators.pattern('^[a-z0-9-]+$')]],
      description: [''],
      subscriptionPlan: ['FREE', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.tenantForm.invalid) return;

    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';

    const request: CreateTenantRequest = this.tenantForm.value;

    this.tenantService.createTenant(request).subscribe({
      next: (tenant) => {
        this.isLoading = false;
        this.successMessage = `Tenant "${tenant.name}" criado com sucesso! Slug: ${tenant.slug}`;
        this.tenantForm.reset();
        setTimeout(() => {
          this.router.navigate(['/admin/tenants']);
        }, 2000);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Erro ao criar tenant. Verifique se o slug já existe.';
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/admin/dashboard']);
  }
}