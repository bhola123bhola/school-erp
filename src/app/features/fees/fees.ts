import { Component } from '@angular/core';
import { ModulePage } from '../../shared/components/module-page/module-page';

@Component({
  selector: 'app-fees',
  imports: [ModulePage],
  template: `
    <app-module-page
      eyebrow="Accounts"
      title="Fees"
      description="Fee structure, collection, receipts, concessions, dues, and defaulter lists."
    />
  `,
})
export class Fees {}
