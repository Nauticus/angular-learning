import { Component, signal, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { switchMap, tap } from 'rxjs';
import { TopicsService } from '../../core/services/topics.service';
import { Topic } from '../../core/models/topic';

@Component({
  selector: 'app-topic-detail',
  imports: [RouterLink],
  template: `
    @if (topic(); as t) {
      <article class="topic-detail">
        <p class="code">{{ t.code }}</p>
        <h1>{{ t.title }}</h1>
        <p class="description">{{ t.description }}</p>
        <p class="status" [class.done]="t.status === 'done'">{{ t.status }}</p>
        @if (t.doc) { <p class="doc">Doc: <code>{{ t.doc }}</code></p> }
      </article>
    } @else if (notFound()) {
      <p>No topic matches <code>{{ requestedId() }}</code>. <a routerLink="/">Back to home</a></p>
    }
  `,
  styles: [`
    .topic-detail { max-width: 36rem; }
    .code { font-family: monospace; font-weight: 700; color: #1a73e8; letter-spacing: 0.1em; }
    .description { color: #444; line-height: 1.6; }
    .status { text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.05em; color: #666; }
    .status.done { color: #188038; }
    .doc { color: #666; }
    code { background: #f3f3f3; padding: 0.1rem 0.3rem; border-radius: 0.25rem; }
  `],
})
export class TopicDetailComponent {
  private route = inject(ActivatedRoute);
  private topicsService = inject(TopicsService);

  protected readonly topic = signal<Topic | undefined>(undefined);
  protected readonly notFound = signal(false);
  protected readonly requestedId = signal('');

  constructor() {
    // paramMap re-emits when /topics/:id changes WITHIN the same component —
    // /topics/a-fundamentals → /topics/c-guards does not recreate us.
    // switchMap cancels the in-flight get() when a new id arrives, so a
    // stale response can never overwrite the newer topic.
    this.route.paramMap.pipe(
      switchMap(p => {
        const id = p.get('id') ?? '';
        this.requestedId.set(id);
        this.notFound.set(false);
        this.topic.set(undefined);
        return this.topicsService.get(id);
      }),
      tap(found => {
        this.topic.set(found);
        this.notFound.set(!found);
      }),
      takeUntilDestroyed()
    ).subscribe();
  }
}
