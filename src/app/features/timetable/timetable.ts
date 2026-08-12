import { Component } from '@angular/core';
import { ModulePage } from '../../shared/components/module-page/module-page';

@Component({
  selector: 'app-timetable',
  imports: [ModulePage],
  template: `
    <app-module-page
      eyebrow="Scheduling"
      title="Timetable"
      description="Class and teacher timetables, periods, and room allocation."
    />
  `,
})
export class Timetable {}
