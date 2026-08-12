import { Component } from '@angular/core';
import { ModulePage } from '../../shared/components/module-page/module-page';

@Component({
  selector: 'app-exams',
  imports: [ModulePage],
  template: `
    <app-module-page
      eyebrow="Academics"
      title="Exams & Results"
      description="Exam setup, marks entry, grading rules, report cards, and result analysis."
    />
  `,
})
export class Exams {}
