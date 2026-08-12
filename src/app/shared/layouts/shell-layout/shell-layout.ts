import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

interface NavItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-shell-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './shell-layout.html',
  styleUrl: './shell-layout.scss',
})
export class ShellLayout {
  readonly navItems: NavItem[] = [
    { label: 'Dashboard', path: '/app/dashboard' },
    { label: 'Students', path: '/app/students' },
    { label: 'Attendance', path: '/app/attendance' },
    { label: 'Fees', path: '/app/fees' },
    { label: 'Exams', path: '/app/exams' },
    { label: 'Timetable', path: '/app/timetable' },
    { label: 'Notices', path: '/app/notices' },
    { label: 'Settings', path: '/app/settings' },
  ];

  constructor(readonly auth: AuthService) {}

  logout(): void {
    this.auth.logout();
  }
}
