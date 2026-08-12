import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-module-page',
  template: `
    <section class="module">
      <header>
        <p>{{ eyebrow }}</p>
        <h2>{{ title }}</h2>
      </header>
      <div class="module__body">
        <p>{{ description }}</p>
        <p class="module__note">UI screens and API integration next phase me add honge.</p>
      </div>
    </section>
  `,
  styles: `
    .module header p {
      margin: 0;
      color: #5d6b7c;
      font-size: 0.85rem;
    }
    .module header h2 {
      margin: 0.25rem 0 1rem;
      font-size: 1.45rem;
    }
    .module__body {
      background: #fff;
      border: 1px solid #d7e0ea;
      border-radius: 1rem;
      padding: 1.25rem;
    }
    .module__body p {
      margin: 0;
      color: #314357;
      line-height: 1.6;
    }
    .module__note {
      margin-top: 0.75rem !important;
      color: #0f6a6a !important;
      font-weight: 600;
    }
  `,
})
export class ModulePage {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) eyebrow!: string;
  @Input({ required: true }) description!: string;
}
