import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  readonly form;

  errorMessage = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {
    this.form = this.fb.nonNullable.group({
      email: ['admin@school.com', [Validators.required, Validators.email]],
      password: ['admin123', [Validators.required, Validators.minLength(4)]],
    });

    if (this.auth.isAuthenticated()) {
      void this.router.navigate(['/app/dashboard']);
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMessage = 'Please enter a valid email and password.';
      return;
    }

    const ok = this.auth.login(this.form.getRawValue());
    if (!ok) {
      this.errorMessage = 'Login failed. Try again.';
      return;
    }

    void this.router.navigate(['/app/dashboard']);
  }
}
