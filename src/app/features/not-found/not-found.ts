import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="not-found">
      <h1>404 — topic not found</h1>
      <p>The route you hit doesn't match any topic.</p>
      <a routerLink="/">Back to home</a>
    </section>
  `,
})
export class NotFoundComponent {}
