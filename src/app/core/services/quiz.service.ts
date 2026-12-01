import { Injectable, signal } from '@angular/core';

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface QuizStage {
  id: string;
  name: string;
  questions: Question[];
}

@Injectable({ providedIn: 'root' })
export class QuizService {
  readonly stages = signal<QuizStage[]>([
    {
      id: 'structural',
      name: 'Structural & DI',
      questions: [
        {
          id: 1,
          text: 'Which of the following is TRUE about the Injection Context?',
          options: [
            'It is open during the entire lifecycle of a component.',
            'It is only available during construction and field initialization.',
            'It can be accessed in ngOnInit by default.',
            'It is a global state that never closes.'
          ],
          correctAnswer: 1,
          explanation: 'The Injection Context is only open during construction and field initialization.'
        },
        {
          id: 2,
          text: 'What happens if you provide a service in the root injector AND in a component\'s providers array?',
          options: [
            'Angular throws a circular dependency error.',
            'The component uses the root instance, ignoring its own provider.',
            'The component gets a unique instance, while the rest of the app uses the root instance.',
            'The root instance is destroyed.'
          ],
          correctAnswer: 2,
          explanation: 'Angular uses a hierarchical DI system; the closest provider wins.'
        },
        {
          id: 3,
          text: 'What is the primary purpose of an InjectionToken?',
          options: [
            'To speed up the compilation process.',
            'To provide a unique identifier for non-class dependencies (e.g. config objects).',
            'To replace the need for services.',
            'To enforce strict typing in templates.'
          ],
          correctAnswer: 1,
          explanation: 'InjectionTokens are used for values that aren\'t classes, like constants or configuration objects.'
        },
        {
          id: 4,
          text: 'What is "Tree-shaking" in the context of providedIn: \'root\'?',
          options: [
            'The process of removing unused services from the final production bundle.',
            'A way to reorganize the component tree.',
            'The process of cleaning up memory after a component is destroyed.',
            'A method for loading services asynchronously.'
          ],
          correctAnswer: 0,
          explanation: 'Because the service is referenced via a token in a way the compiler can track, it can be removed if never used.'
        },
        {
          id: 5,
          text: 'Which function allows you to manually enter an injection context after the constructor has finished?',
          options: [
            'enterInjectionContext()',
            'runInInjectionContext()',
            'createInjectorContext()',
            'injectContext()'
          ],
          correctAnswer: 1,
          explanation: 'runInInjectionContext takes an injector and a function to execute within that context.'
        },
        {
          id: 6,
          text: 'What is the result of using the @Optional() decorator on a dependency?',
          options: [
            'The app crashes if the dependency is missing.',
            'The dependency is provided as a singleton.',
            'The dependency is returned as null if not found instead of throwing an error.',
            'The dependency is loaded lazily.'
          ],
          correctAnswer: 2,
          explanation: '@Optional tells Angular that the dependency is not strictly required.'
        },
        {
          id: 7,
          text: 'What does the @SkipSelf() decorator do?',
          options: [
            'It prevents the component from being rendered.',
            'It tells the injector to ignore the local provider and start searching from the parent.',
            'It skips the construction of the service.',
            'It prevents the service from being destroyed.'
          ],
          correctAnswer: 1,
          explanation: '@SkipSelf forces the DI system to skip the current injector and look at the parent.'
        },
        {
          id: 8,
          text: 'Which of these is a valid way to provide a dependency using a factory?',
          options: [
            'useValue',
            'useExisting',
            'useFactory',
            'useClass'
          ],
          correctAnswer: 2,
          explanation: 'useFactory allows you to define a function that returns the dependency instance.'
        },
        {
          id: 9,
          text: 'What is the purpose of the @Host() decorator in DI?',
          options: [
            'To make a service available globally.',
            'To stop the search for a provider once the host component is reached.',
            'To force the service to be a singleton.',
            'To inject the Window object.'
          ],
          correctAnswer: 1,
          explanation: '@Host limits the injector search to the current component and its ancestors up to the host component.'
        },
        {
          id: 10,
          text: 'How do you provide multiple values for the same token?',
          options: [
            'By using a list of tokens.',
            'By setting multi: true in the provider configuration.',
            'By using @MultiInject().',
            'It is not possible in Angular.'
          ],
          correctAnswer: 1,
          explanation: 'The multi: true flag tells Angular to collect all providers for that token into an array.'
        }
      ]
    },
    {
      id: 'view',
      name: 'The View & Templating',
      questions: [
        {
          id: 1,
          text: 'What is the "Banana-in-a-Box" syntax used for?',
          options: [
            'One-way data binding',
            'Two-way data binding',
            'Defining a new component',
            'Handling events only'
          ],
          correctAnswer: 1,
          explanation: '[(ngModel)] provides two-way binding: updating the view when the model changes and vice versa.'
        },
        {
          id: 2,
          text: 'Which modern Angular block is used for looping through a list?',
          options: [
            '@loop',
            '@each',
            '@for',
            '*ngFor'
          ],
          correctAnswer: 2,
          explanation: 'The new @for block is the modern, optimized way to handle lists in Angular.'
        },
        {
          id: 3,
          text: 'What is the purpose of the "track" expression in @for?',
          options: [
            'To sort the list alphabetically.',
            'To tell Angular how to uniquely identify items for optimal DOM reuse.',
            'To filter out duplicate items.',
            'To track how many times the loop has run.'
          ],
          correctAnswer: 1,
          explanation: 'Tracking allows Angular to move existing DOM elements instead of recreating them when the list changes.'
        },
        {
          id: 4,
          text: 'What does a Template Reference Variable (#var) do?',
          options: [
            'It creates a new component.',
            'It creates a reference to a DOM element or component instance in the template.',
            'It defines a global variable in TypeScript.',
            'It creates a hidden input field.'
          ],
          correctAnswer: 1,
          explanation: '#var creates a local reference that can be passed into methods or other bindings.'
        },
        {
          id: 5,
          text: 'Which of these is used for "Content Projection" in Angular?',
          options: [
            '<ng-template>',
            '<ng-container>',
            '<ng-content>',
            '<ng-outlet>'
          ],
          correctAnswer: 2,
          explanation: '<ng-content> acts as a slot where the parent component can plug in HTML.'
        },
        {
          id: 6,
          text: 'What is the difference between [property] and interpolation {{ }}?',
          options: [
            'There is no difference.',
            'Interpolation is for attributes, property binding is for events.',
            'Interpolation always converts values to strings; property binding preserves the type.',
            'Property binding is slower than interpolation.'
          ],
          correctAnswer: 2,
          explanation: 'Interpolation is essentially sugar for property binding but always coerces the result to a string.'
        },
        {
          id: 7,
          text: 'What does the @switch block do in Angular templates?',
          options: [
            'Toggles a boolean value.',
            'Renders one of several elements based on a condition.',
            'Switches the entire page to a new route.',
            'Toggles the visibility of a component.'
          ],
          correctAnswer: 1,
          explanation: '@switch is a declarative way to handle multiple mutually exclusive rendering options.'
        },
        {
          id: 8,
          text: 'What is a Pipe used for in Angular templates?',
          options: [
            'To filter data in the TypeScript class.',
            'To transform data for display purposes without changing the original value.',
            'To connect the template to a service.',
            'To handle API requests.'
          ],
          correctAnswer: 1,
          explanation: 'Pipes like | date or | uppercase format data specifically for the view.'
        },
        {
          id: 9,
          text: 'How do you bind a dynamic CSS class based on a boolean?',
          options: [
            '[class]="boolean ? \'active\' : \'\'"',
            '[class.active]="boolean"',
            'Both are correct',
            'None of the above'
          ],
          correctAnswer: 2,
          explanation: 'Both the ternary approach and the specific class binding [class.name] work.'
        },
        {
          id: 10,
          text: 'What is the purpose of <ng-container>?',
          options: [
            'To create a new DOM element.',
            'To group elements without adding an extra node to the DOM.',
            'To serve as a replacement for <div>.',
            'To define a template for a loop.'
          ],
          correctAnswer: 1,
          explanation: '<ng-container is a logical grouping element that does not render a tag in the final HTML.'
        }
      ]
    },
    {
      id: 'reactivity',
      name: 'Reactivity (Signals & RxJS)',
      questions: [
        {
          id: 1,
          text: 'What is a Signal in Angular?',
          options: [
            'A way to send messages to the server.',
            'A wrapper around a value that notifies consumers when it changes.',
            'A replacement for the Router.',
            'A type of event emitter.'
          ],
          correctAnswer: 1,
          explanation: 'Signals provide a granular way to track state changes and optimize rendering.'
        },
        {
          id: 2,
          text: 'What is the laziest part of a computed() signal?',
          options: [
            'It never runs.',
            'It runs only once at startup.',
            'It only recalculates when its dependencies change and its value is actually read.',
            'It runs on every change detection cycle.'
          ],
          correctAnswer: 2,
          explanation: 'Computed signals are both lazily evaluated and memoized.'
        },
        {
          id: 3,
          text: 'When should you use an effect() instead of a computed()?',
          options: [
            'To calculate a new value from existing signals.',
            'To transform data for the template.',
            'To perform a side effect like logging or updating localStorage.',
            'To replace a service call.'
          ],
          correctAnswer: 2,
          explanation: 'Computed is for deriving state; effect is for "doing things" in response to state changes.'
        },
        {
          id: 4,
          text: 'What happens if you read a signal inside an async function after an await?',
          options: [
            'The signal is read normally.',
            'The reactive context is lost, and the signal is not tracked as a dependency.',
            'The app crashes.',
            'The await is automatically converted to a signal.'
          ],
          correctAnswer: 1,
          explanation: 'Reactive contexts are synchronous. Reads after an await are not tracked.'
        },
        {
          id: 5,
          text: 'Which RxJS operator is best for "search-as-you-type" to avoid hammering the server?',
          options: [
            'mergeMap',
            'concatMap',
            'switchMap',
            'exhaustMap'
          ],
          correctAnswer: 2,
          explanation: 'switchMap cancels the previous request if a new one is started.'
        },
        {
          id: 6,
          text: 'What is the difference between forkJoin and combineLatest?',
          options: [
            'They are identical.',
            'forkJoin waits for all to complete; combineLatest emits whenever any source emits.',
            'combineLatest waits for all to complete; forkJoin emits on every change.',
            'forkJoin is for signals; combineLatest is for observables.'
          ],
          correctAnswer: 1,
          explanation: 'forkJoin is like Promise.all(); combineLatest is for continuous synchronization.'
        },
        {
          id: 7,
          text: 'What does toSignal() do?',
          options: [
            'Converts a signal into an observable.',
            'Converts an observable into a signal.',
            'Forces a signal to be writable.',
            'Destroyed an observable.'
          ],
          correctAnswer: 1,
          explanation: 'toSignal creates a signal that tracks the latest value of an observable.'
        },
        {
          id: 8,
          text: 'What is the purpose of the untracked() function?',
          options: [
            'To stop a signal from ever updating.',
            'To read a signal without creating a dependency in a computed or effect.',
            'To remove a signal from the DI container.',
            'To stop an observable.'
          ],
          correctAnswer: 1,
          explanation: 'untracked allows you to read a signal\'s value without making the consumer depend on it.'
        },
        {
          id: 9,
          text: 'What is a "Limp Mode" injection?',
          options: [
            'A failure state where the app stops working.',
            'A way to inject root-provided services even when no injector context is present.',
            'A way to run the app without a browser.',
            'A mode for low-power devices.'
          ],
          correctAnswer: 1,
          explanation: 'Limp mode allows injecting providedIn: \'root\' services when the standard DI tree is unavailable.'
        },
        {
          id: 10,
          text: 'Which operator should be used to handle errors in an RxJS stream without killing the stream?',
          options: [
            'catchError',
            'retry',
            'filter',
            'map'
          ],
          correctAnswer: 0,
          explanation: 'catchError allows you to intercept an error and return a fallback observable.'
        }
      ]
    },
    {
      id: 'engine',
      name: 'The Engine (Lifecycle & CD)',
      questions: [
        {
          id: 1,
          text: 'In what order do the primary hooks run during initialization?',
          options: [
            'ngOnInit → ngOnChanges → ngDoCheck',
            'ngOnChanges → ngOnInit → ngDoCheck',
            'constructor → ngOnInit → ngOnChanges',
            'ngDoCheck → ngOnInit → ngOnChanges'
          ],
          correctAnswer: 1,
          explanation: 'The order is: Constructor → ngOnChanges → ngOnInit → ngDoCheck.'
        },
        {
          id: 2,
          text: 'What is the main benefit of ChangeDetectionStrategy.OnPush?',
          options: [
            'It makes the app run in a loop.',
            'It tells Angular to only check the component if an @Input changes or an event fires.',
            'It disables change detection entirely.',
            'It forces the component to re-render on every single tick.'
          ],
          correctAnswer: 1,
          explanation: 'OnPush significantly boosts performance by skipping subtrees that haven\'t changed.'
        },
        {
          id: 3,
          text: 'What is the purpose of DestroyRef?',
          options: [
            'To recreate a component.',
            'To provide a way to register cleanup logic without implementing ngOnDestroy.',
            'To destroy the root injector.',
            'To force a component to re-render.'
          ],
          correctAnswer: 1,
          explanation: 'DestroyRef allows you to register cleanup callbacks anywhere in the component, not just in ngOnDestroy.'
        },
        {
          id: 4,
          text: 'What is "ExpressionChangedAfterItHasBeenCheckedError"?',
          options: [
            'A syntax error in the HTML.',
            'A runtime error when a value changes after Angular already checked the view.',
            'An error caused by a circular dependency.',
            'A CSS error.'
          ],
          correctAnswer: 1,
          explanation: 'This happens when a property is updated after the view was checked, which would lead to an inconsistent UI.'
        },
        {
          id: 5,
          text: 'What is the difference between ngAfterViewInit and afterNextRender()?',
          options: [
            'There is no difference.',
            'ngAfterViewInit is for signals; afterNextRender is for observables.',
            'afterNextRender is guaranteed to run only after the browser has actually painted the pixels.',
            'afterNextRender runs before the view is initialized.'
          ],
          correctAnswer: 2,
          explanation: 'afterNextRender is the safe way to perform DOM operations that require a final painted state.'
        },
        {
          id: 6,
          text: 'What is Zone.js?',
          options: [
            'A library for managing CSS.',
            'A mechanism that intercepts async operations to tell Angular when to run change detection.',
            'A new way to define signals.',
            'A routing library.'
          ],
          correctAnswer: 1,
          explanation: 'Zone.js wraps async APIs (like setTimeout) to notify Angular that "something happened" and the UI might need updating.'
        },
        {
          id: 7,
          text: 'Which hook should be used to read the results of a @ViewChild query?',
          options: [
            'ngOnInit',
            'ngOnChanges',
            'ngAfterViewInit',
            'constructor'
          ],
          correctAnswer: 2,
          explanation: 'View queries are only resolved after the view has been fully initialized.'
        },
        {
          id: 8,
          text: 'What is the "Zoneless" approach in modern Angular?',
          options: [
            'Running the app without a browser.',
            'Removing Zone.js and relying on Signals to trigger targeted updates.',
            'Using only RxJS for everything.',
            'Disabling change detection entirely.'
          ],
          correctAnswer: 1,
          explanation: 'Zoneless Angular uses Signals to know exactly which component needs updating, removing the need for global Zone.js checks.'
        },
        {
          id: 9,
          text: 'What does ngDoCheck do?',
          options: [
            'It runs once when the component is created.',
            'It runs every time Angular checks for changes, allowing for manual change detection.',
            'It destroys the component.',
            'It initializes the inputs.'
          ],
          correctAnswer: 1,
          explanation: 'ngDoCheck is the "paranoid" hook that runs on every check cycle.'
        },
        {
          id: 10,
          text: 'When is the best time to unsubscribe from a long-running observable?',
          options: [
            'ngOnInit',
            'ngAfterViewInit',
            'ngOnDestroy',
            'constructor'
          ],
          correctAnswer: 2,
          explanation: 'ngOnDestroy (or DestroyRef) is the designated place for cleanup to avoid memory leaks.'
        }
      ]
    },
    {
      id: 'orchestration',
      name: 'Orchestration & Architecture',
      questions: [
        {
          id: 1,
          text: 'What is the difference between loadComponent and loadChildren?',
          options: [
            'loadComponent loads a single component; loadChildren loads an entire set of routes.',
            'loadComponent is for services; loadChildren is for components.',
            'There is no difference.',
            'loadChildren is faster than loadComponent.'
          ],
          correctAnswer: 0,
          explanation: 'loadComponent is for single-page lazy loading; loadChildren is for loading a feature module/route config.'
        },
        {
          id: 2,
          text: 'What is a Route Guard (e.g. canActivate)?',
          options: [
            'A tool to protect the DOM from XSS.',
            'A function that determines if a user can navigate to a specific route.',
            'A way to speed up page loads.',
            'A CSS guard for layouts.'
          ],
          correctAnswer: 1,
          explanation: 'Guards are used for authentication and authorization checks before navigation.'
        },
        {
          id: 3,
          text: 'In what order do Guard and Resolver run?',
          options: [
            'Resolver first, then Guard.',
            'Guard first, then Resolver.',
            'They run simultaneously.',
            'It depends on the route order.'
          ],
          correctAnswer: 1,
          explanation: 'Guards decide IF you can enter; Resolvers fetch the DATA you need once you are allowed in.'
        },
        {
          id: 4,
          text: 'What is an HTTP Interceptor used for?',
          options: [
            'To prevent the app from crashing on 404s.',
            'To globally modify requests or responses (e.g. adding Auth tokens).',
            'To replace the HttpClient service.',
            'To speed up the internet connection.'
          ],
          correctAnswer: 1,
          explanation: 'Interceptors are middleware for HTTP calls.'
        },
        {
          id: 5,
          text: 'What is the purpose of the "App Root" scope in DI?',
          options: [
            'To make services available only to the root component.',
            'To provide a singleton that is shared across the entire application.',
            'To prevent services from being tree-shaken.',
            'To load services only on the home page.'
          ],
          correctAnswer: 1,
          explanation: 'The root scope ensures a single instance is shared app-wide.'
        },
        {
          id: 6,
          text: 'How does a "CanMatch" guard differ from "CanActivate"?',
          options: [
            'CanMatch is for routes; CanActivate is for components.',
            'CanMatch can prevent the route from even being matched, allowing a fallback route.',
            'CanMatch runs after the component is created.',
            'There is no difference.'
          ],
          correctAnswer: 1,
          explanation: 'CanMatch allows Angular to skip a route and try the next one if the guard returns false.'
        },
        {
          id: 7,
          text: 'What is a "feature-first" directory structure?',
          options: [
            'Putting all components in one folder and all services in another.',
            'Grouping files by business domain (e.g. /users, /products) rather than technical type.',
            'Prioritizing features over bug fixes.',
            'Using only one big component for the whole app.'
          ],
          correctAnswer: 1,
          explanation: 'Feature-first organization scales better as the app grows.'
        },
        {
          id: 8,
          text: 'Why is lazy loading important for large apps?',
          options: [
            'It makes the code easier to read.',
            'It reduces the initial bundle size, improving the time-to-first-paint.',
            'It prevents the use of signals.',
            'It is required for SSR.'
          ],
          correctAnswer: 1,
          explanation: 'Lazy loading ensures users only download the code they actually need for the current page.'
        },
        {
          id: 9,
          text: 'What is the purpose of the RouterLink directive?',
          options: [
            'To navigate to a URL using JavaScript.',
            'To provide a declarative way to navigate without reloading the page.',
            'To define the route paths in the config.',
            'To protect routes from unauthorized users.'
          ],
          correctAnswer: 1,
          explanation: 'RouterLink handles navigation while staying within the Angular SPA context.'
        },
        {
          id: 10,
          text: 'When should you use a state management library like NgRx over a simple Signal-based service?',
          options: [
            'When the app has only 2-3 components.',
            'When the state is very simple.',
            'When you have complex, multi-step state transitions and need a strict audit trail (Redux pattern).',
            'When you want to avoid using RxJS.'
          ],
          correctAnswer: 2,
          explanation: 'NgRx is for complex, predictable state changes in very large applications.'
        }
      ]
    }
  ]);
}
