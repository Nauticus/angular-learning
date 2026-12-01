import { inject } from '@angular/core';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { TopicsService } from './core/services/topics.service';

export const serverRoutes: ServerRoute[] = [
  {
    // Prerender every topic page at build time. Parameterized routes
    // require getPrerenderParams to enumerate the values to render.
    path: 'topics/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const topicsService = inject(TopicsService);
      return topicsService.list().map((topic) => ({ id: topic.id }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
