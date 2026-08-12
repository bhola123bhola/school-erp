import { Injectable, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthUser, LoginRequest, UserRole } from '../models/user.model';

const STORAGE_KEY = 'school_erp_auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly currentUserSignal = signal<AuthUser | null>(this.readStoredUser());

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isAuthenticated = computed(() => !!this.currentUserSignal());
  readonly userRole = computed(() => this.currentUserSignal()?.role ?? null);

  constructor(private readonly router: Router) {}

  login(payload: LoginRequest): boolean {
    const role = this.resolveDemoRole(payload.email);
    const user: AuthUser = {
      id: '1',
      name: this.displayName(role),
      email: payload.email,
      role,
      token: `demo-token-${role}`,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    this.currentUserSignal.set(user);
    return true;
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
    this.currentUserSignal.set(null);
    void this.router.navigate(['/login']);
  }

  hasRole(roles: UserRole[]): boolean {
    const role = this.userRole();
    return !!role && roles.includes(role);
  }

  getToken(): string | null {
    return this.currentUserSignal()?.token ?? null;
  }

  private readStoredUser(): AuthUser | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  }

  private resolveDemoRole(email: string): UserRole {
    const value = email.toLowerCase();
    if (value.includes('teacher')) return 'teacher';
    if (value.includes('student')) return 'student';
    if (value.includes('parent')) return 'parent';
    if (value.includes('account')) return 'accountant';
    if (value.includes('library')) return 'librarian';
    return 'admin';
  }

  private displayName(role: UserRole): string {
    const labels: Record<UserRole, string> = {
      admin: 'School Admin',
      teacher: 'Class Teacher',
      student: 'Student',
      parent: 'Parent',
      accountant: 'Accountant',
      librarian: 'Librarian',
    };
    return labels[role];
  }
}
