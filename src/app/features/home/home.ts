import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TopicsService } from '../../core/services/topics.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <section>
      <h1>Learning topics</h1>
      <p>Pick a topic. Each is its own route — that's the whole lesson: a thin data registry + a dynamic route.</p>
      <ul class="topic-list">
        @for (topic of topics; track topic.id) {
          <li>
            <a [routerLink]="['/topics', topic.id]">
              <span class="code">{{ topic.code }}</span>
              <span class="details">
                <span class="title">{{ topic.title }}</span>
                <span class="status" [class.done]="topic.status === 'done'">
                  {{ topic.status }}
                </span>
              </span>
            </a>
          </li>
        }
      </ul>
    </section>
  `,
  styles: [`
    .topic-list { list-style: none; padding: 0; display: grid; gap: 0.75rem; max-width: 36rem; }
    a { display: flex; align-items: center; gap: 0.75rem; padding: 1rem; border: 1px solid #e2e2e2; border-radius: 0.5rem; text-decoration: none; color: inherit; }
    a:hover { border-color: #1a73e8; background: #f8fbff; }
    .code { font-family: monospace; font-weight: 700; color: #1a73e8; }
    .details { display: flex; flex-direction: column; }
    .title { font-weight: 600; }
    .status { font-size: 0.75rem; color: #666; text-transform: uppercase; letter-spacing: 0.05em; }
    .status.done { color: #188038; }
  `],
})
export class HomeComponent {
  private topicsService = inject(TopicsService);
  protected readonly topics = this.topicsService.list();
}
