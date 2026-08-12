import { Component } from '@angular/core';
import { ModulePage } from '../../shared/components/module-page/module-page';

@Component({
  selector: 'app-attendance',
  imports: [ModulePage],
  template: `
    <app-module-page
      eyebrow="Daily operations"
      title="Attendance"
      description="Class-wise student attendance marking, monthly reports, and absentee tracking."
    />
  `,
})
export class Attendance {}
