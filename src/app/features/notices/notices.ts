import { Component } from '@angular/core';
import { ModulePage } from '../../shared/components/module-page/module-page';

@Component({
  selector: 'app-notices',
  imports: [ModulePage],
  template: `
    <app-module-page
      eyebrow="Communication"
      title="Notices"
      description="Circulars, announcements, and parent/student notifications."
    />
  `,
})
export class Notices {}
