import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../../core/services/auth.service';
import { ApiError } from '../../../core/models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  loading = false;
  error: string | null = null;
  showResendLink = false;
  unverifiedEmail = '';
  sessionRevokedWarning = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  ngOnInit(): void {
    this.sessionRevokedWarning =
      this.route.snapshot.queryParamMap.get('error') === 'session_revoked';
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.loading = true;
    this.error = null;
    this.showResendLink = false;

    const { email, password } = this.loginForm.value as { email: string; password: string };

    this.authService.login(email, password).subscribe({
      next: () => {
        const next = this.route.snapshot.queryParamMap.get('next') ?? '/admin';
        this.router.navigateByUrl(next);
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        const apiErr = err.error as ApiError | undefined;
        const msg = apiErr?.message ?? '';

        if (msg.toLowerCase().includes('not verified')) {
          this.error = 'Your email address has not been verified yet.';
          this.showResendLink = true;
          this.unverifiedEmail = email;
        } else if (err.status === 423 || msg.toLowerCase().includes('locked')) {
          this.error = msg || 'Account is temporarily locked. Please try again later.';
        } else {
          this.error = 'Wrong email or password.';
        }
      },
    });
  }

  resendVerification(): void {
    if (!this.unverifiedEmail) return;
    this.authService.resendVerification(this.unverifiedEmail).subscribe({
      next: () => {
        this.error = 'Verification email sent. Please check your inbox.';
        this.showResendLink = false;
      },
      error: () => {
        this.error = 'Could not send verification email. Please try again.';
      },
    });
  }
}
