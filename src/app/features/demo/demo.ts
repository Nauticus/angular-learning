import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToggleComponent } from '../../shared/components/toggle/toggle';

@Component({
  selector: 'app-demo',
  imports: [ToggleComponent, RouterLink],
  template: `
    <section class="demo">
      <h1>Two-way binding demo</h1>
      <p>The parent owns <code>isDarkMode</code>. The toggle renders the checkbox; clicking it updates the parent's signal through <code>checkedChange</code>.</p>

      <div class="controls">
        <app-toggle label="Dark mode" [(checked)]="isDarkMode" />
      </div>

      <p class="state">
        Parent state: <code>{{ isDarkMode() }}</code>
      </p>

      <a routerLink="/">Back to home</a>
    </section>
  `,
  styles: [`
    .demo { max-width: 36rem; }
    .controls { margin: 1.5rem 0; }
    .state code { background: #f3f3f3; padding: 0.1rem 0.4rem; border-radius: 0.25rem; }
  `],
})
export class DemoComponent {
  protected readonly isDarkMode = signal(false);
}
