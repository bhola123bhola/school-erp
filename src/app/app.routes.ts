import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { ShellLayout } from './shared/layouts/shell-layout/shell-layout';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'app/dashboard',
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'app',
    component: ShellLayout,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'students',
        loadComponent: () =>
          import('./features/students/students').then((m) => m.Students),
      },
      {
        path: 'students/new',
        loadComponent: () =>
          import('./features/students/student-form/student-form').then(
            (m) => m.StudentForm,
          ),
      },
      {
        path: 'students/:id/edit',
        loadComponent: () =>
          import('./features/students/student-form/student-form').then(
            (m) => m.StudentForm,
          ),
      },
      {
        path: 'attendance',
        loadComponent: () =>
          import('./features/attendance/attendance').then((m) => m.Attendance),
      },
      {
        path: 'fees',
        loadComponent: () => import('./features/fees/fees').then((m) => m.Fees),
      },
      {
        path: 'exams',
        loadComponent: () => import('./features/exams/exams').then((m) => m.Exams),
      },
      {
        path: 'timetable',
        loadComponent: () =>
          import('./features/timetable/timetable').then((m) => m.Timetable),
      },
      {
        path: 'notices',
        loadComponent: () =>
          import('./features/notices/notices').then((m) => m.Notices),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/settings/settings').then((m) => m.Settings),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'app/dashboard',
  },
];
