import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  readonly cards = [
    { label: 'Total Students', value: '1,248', hint: 'Active this session' },
    { label: 'Today Attendance', value: '92%', hint: 'Across all classes' },
    { label: 'Fee Collected', value: '₹4.6L', hint: 'This month' },
    { label: 'Pending Dues', value: '186', hint: 'Student accounts' },
  ];
}
