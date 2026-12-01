import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home';
import { TopicsService } from './core/services/topics.service';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'topics/:id',
    loadComponent: () =>
      import('./features/topic-detail/topic-detail').then((m) => m.TopicDetailComponent),
  },
  {
    path: 'quiz',
    loadComponent: () => import('./features/quiz/quiz').then((m) => m.QuizComponent),
  },
  {
    path: 'lifecycle',
    loadComponent: () => import('./features/lifecycle/lifecycle').then((m) => m.LifecycleComponent),
  },
  {
    path: 'demo',
    loadComponent: () => import('./features/demo/demo').then((m) => m.DemoComponent),
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFoundComponent),
  },
];
