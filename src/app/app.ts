import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  template: `
    <header class="app-header">
      <h1><a routerLink="/">Learning Topics</a></h1>
      <nav class="app-nav">
        <a routerLink="/demo">Demo</a>
        <a routerLink="/lifecycle">Lifecycle</a>
      </nav>
    </header>
    <main>
      <router-outlet />
    </main>
    <footer>
      <p>Angular + RxJS — topic A → G</p>
    </footer>
  `,
  styles: [
    `
      :host {
        display: flex;
        flex-direction: column;
        min-height: 100dvh;
      }
      .app-header {
        padding: 1rem 1.5rem;
        border-bottom: 1px solid #e2e2e2;
      }
      .app-header h1 a {
        color: inherit;
        text-decoration: none;
      }
      .app-nav {
        margin-top: 0.5rem;
      }
      .app-nav a {
        color: #1a73e8;
        text-decoration: none;
        margin-right: 0.75rem;
      }
      main {
        flex: 1;
        padding: 1.5rem;
      }
      footer {
        padding: 1rem 1.5rem;
        border-top: 1px solid #e2e2e2;
        color: #777;
        font-size: 0.85rem;
      }
    `,
  ],
})
export class App {}
