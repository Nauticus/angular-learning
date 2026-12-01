import { Service } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Topic } from '../models/topic';

const TOPICS: Topic[] = [
  {
    id: 'a-fundamentals',
    code: 'A',
    title: 'Routing fundamentals',
    description:
      'Routes anatomy (path, component, children, loadComponent), navigation (routerLink vs router.navigate), <router-outlet>, ActivatedRoute snapshot vs params.',
    doc: 'docs/routing/01-a-fundamentals.md',
    status: 'done',
  },
  {
    id: 'b-structure',
    code: 'B',
    title: 'Structure & lazy loading',
    description:
      'Canonical core/shared/features layout, loadComponent vs loadChildren, feature-first directories.',
    doc: 'docs/routing/02-structure-and-layout.md',
    status: 'done',
  },
  {
    id: 'c-guards',
    code: 'C',
    title: 'Route guards',
    description:
      'canActivate, canDeactivate, canMatch, canLoad, resolve — when each runs and what it returns.',
    doc: 'docs/routing/03-guards.md',
    status: 'done',
  },
  {
    id: 'd-rxjs-integration',
    code: 'D',
    title: 'RxJS & Angular integration',
    description:
      'Mental model (signals vs observables), switchMap race-safety, subscription patterns, surfaces, interop with rxResource.',
    doc: 'docs/routing/04-rxjs-integration.md',
    status: 'done',
  },
  {
    id: 'e-route-params',
    code: 'E',
    title: 'Route params & query params',
    description:
      'paramMap vs snapshot, params re-emit without recreating the component, race-safe fetching, query params traps, skipLocationChange, nested routes.',
    status: 'in-progress',
  },
  {
    id: 'f-two-way-binding',
    code: 'F',
    title: 'Two-way binding (model())',
    description:
      'model() vs model.required() vs input(), banana-in-a-box, who owns the state, React props equivalence.',
    status: 'in-progress',
  },
  {
    id: 'g-component-lifecycle',
    code: 'G',
    title: 'Component lifecycle',
    description:
      'The 8 interfaces plus DestroyRef / afterNextRender / afterEveryRender / afterRenderEffect — what runs when, and why most of them disappear in a signals-first component.',
    status: 'in-progress',
  },
];

@Service()
export class TopicsService {
  list(): Topic[] {
    return TOPICS;
  }

  /**
   * Simulates an async fetch with a small delay, so the race-safe
   * switchMap pattern in the component is real, not decorative.
   */
  get(id: string): Observable<Topic | undefined> {
    const found = TOPICS.find((t) => t.id === id);
    return of(found).pipe(delay(150));
  }
}
