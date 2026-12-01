import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  DestroyRef,
  DoCheck,
  ElementRef,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
  afterEveryRender,
  afterNextRender,
  afterRenderEffect,
  ContentChild,
  Directive,
  inject,
  input,
  signal,
  ViewChild,
} from '@angular/core';

let nextChildId = 1;

/**
 * A tiny marker directive. Content queries find PROJECTED NODES reliably when they
 * query a directive (a bare #ref inside projected content is not guaranteed).
 */
@Directive({ selector: '[appProj]', standalone: true })
export class ProjMarker {}

/**
 * The component that actually logs. Every hook prints its name plus how many times
 * it has fired, so you can SEE how noisy the "*Checked" and "DoCheck" hooks are.
 *
 * Watch the console prefix: [#1], [#2] … a new number means a NEW instance.
 */
@Component({
  selector: 'app-hook-log',
  imports: [],
  template: `
    <div class="box">
      <p>
        instance <strong>#{{ id }}</strong> · topicId input = <code>{{ topicId() }}</code> · ticks =
        <strong>{{ ticks() }}</strong>
      </p>
      <!-- this binding is what makes change detection have work to do -->
      <p #domNode>projected content lives below ↑</p>
      <ng-content />
    </div>
  `,
  styles: [
    `
      .box {
        border: 1px solid #e2e2e2;
        border-radius: 0.5rem;
        padding: 0.75rem 1rem;
        background: #fafafa;
      }
      code {
        background: #f0f0f0;
        padding: 0.1rem 0.3rem;
        border-radius: 0.25rem;
      }
    `,
  ],
})
export class HookLogComponent
  implements
    OnChanges,
    OnInit,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  // ── inputs / queries ───────────────────────────────────────────────────
  /** Changing this from the parent is what fires ngOnChanges. */
  readonly topicId = input.required<string>();

  /** Available from ngAfterViewInit onwards (it's in THIS component's template). */
  @ViewChild('domNode') domNode?: ElementRef<HTMLParagraphElement>;

  /** Available from ngAfterContentInit onwards (a node projected in via <ng-content>). */
  @ContentChild(ProjMarker) projected?: ProjMarker;

  /** A signal the parent bumps, to force change-detection cycles. A real input. */
  readonly ticks = input(0);

  // ── logging plumbing ───────────────────────────────────────────────────
  private readonly id = nextChildId++;
  private readonly counts = new Map<string, number>();

  private log(hook: string): void {
    const n = (this.counts.get(hook) ?? 0) + 1;
    this.counts.set(hook, n);
    console.log(`[lifecycle #${this.id}] ${hook}  ×${n}`);
  }

  constructor() {
    this.log('constructor  (DI runs here, DOM does not exist yet)');

    // ── the three "function-style" hooks, registered in the constructor ──

    // Cleanup without ngOnDestroy — runs whenever this instance is destroyed.
    inject(DestroyRef).onDestroy(() => this.log('DestroyRef.onDestroy()'));

    // Once, after the browser has painted. Does NOT run during SSR.
    afterNextRender({ read: () => this.log('afterNextRender()  (once, DOM painted)') });

    // After EVERY render of the app. Loud on purpose.
    afterEveryRender({ read: () => this.log('afterEveryRender()') });

    // Re-runs whenever a signal it reads changes. Reads only — never write signals here.
    afterRenderEffect(() => {
      const t = this.ticks();
      this.log(`afterRenderEffect()  (saw ticks = ${t})`);
    });
  }

  // ── the 8 lifecycle interfaces ─────────────────────────────────────────

  ngOnChanges(changes: SimpleChanges): void {
    // NOT hardcoded to one input: ngOnChanges fires for ANY input that changed
    // (here both `topicId` and `ticks` arrive through the same hook).
    const parts = Object.entries(changes).map(
      ([name, c]) => `${name}: ${String(c.previousValue)} → ${String(c.currentValue)}`,
    );
    this.log(`ngOnChanges  (${parts.join(', ')})`);
  }

  ngOnInit(): void {
    this.log('ngOnInit  (inputs are set, DOM still not ready)');
  }

  ngDoCheck(): void {
    this.log('ngDoCheck');
  }

  ngAfterContentInit(): void {
    this.log(`ngAfterContentInit  (projected marker found: ${this.projected ? 'yes' : 'no'})`);
  }

  ngAfterContentChecked(): void {
    this.log('ngAfterContentChecked');
  }

  ngAfterViewInit(): void {
    this.log(`ngAfterViewInit  (own DOM ready: ${this.domNode?.nativeElement.tagName ?? 'n/a'})`);
  }

  ngAfterViewChecked(): void {
    this.log('ngAfterViewChecked');
  }

  ngOnDestroy(): void {
    this.log('ngOnDestroy');
  }
}

/**
 * The page. Everything here exists to trigger a hook on demand —
 * open DevTools console BEFORE clicking, then click one thing at a time.
 */
@Component({
  selector: 'app-lifecycle',
  imports: [HookLogComponent, ProjMarker],
  template: `
    <h1>Component lifecycle</h1>
    <p class="hint">
      Open the console first. Each line is one hook. <code>#n</code> is which instance logged it,
      <code>×n</code> is how many times that hook has fired on that instance.
    </p>

    <div class="controls">
      <div class="control">
        <button (click)="changeInput()">change topicId → ngOnChanges</button>
        <p class="why">
          Когато родителят промени <code class="code">topicId</code>, Angular забелязва разликата. Той задейства 
          <code class="code">ngOnChanges</code>, за да ви уведоми точно какво се е променило (напр. 'A' стана 'C'). След това, той прави 
          бърза 'проверка на здравето' на изгледа: <code class="code">ngDoCheck → ngAfterContentChecked → ngAfterViewChecked</code>. 
          Забележете, че <code class="code">ngOnInit</code> остава мълчалив — той се случва само веднъж, когато компонентът е 'роден' за първи път.
        </p>
      </div>

      <div class="control">
        <button (click)="tick.set(tick() + 1)">bump signal → DoCheck / *Checked</button>
        <p class="why">
          Увеличаването на сигнала <code class="code">tick()</code> също се счита за промяна на входните данни, така че 
          <code class="code">ngOnChanges</code> отново се задейства. Тъй като нещо в интерфейса трябва да се обнови, 
          куките за проверка ('check' hooks) изпълняват нов цикъл. Следете как броячите <code class="code">×n</code> растат: куките 
          <code class="code">*Checked</code> са шумни нарочно, затова никога не слагайте тежка логика в тях — те се изпълняват постоянно!
        </p>
      </div>

      <div class="control">
        <button data-testid="toggle" (click)="show.set(!show())">
          {{ show() ? 'destroy' : 'create' }} child → full cycle
        </button>
        <p class="why">
          Превключването на <code class="code">&#64;if</code> физически добавя или премахва компонента 
          от страницата. При премахване се задействат куките за 'почистване' (<code class="code">ngOnDestroy</code> и 
          <code class="code">DestroyRef</code>). При създаване получавате съвсем нов екземпляр (нов <code class="code">#id</code>) 
          и целият процес на 'раждане' започва отначало. Тук трябва да спирате таймери или да се отписвате 
          от потоци, за да избегнете изтичане на памет (memory leaks).
        </p>
      </div>

      <div class="control">
        <button (click)="addSecond()">add a 2nd instance → new #id</button>
        <p class="why">
          Добавянето на втори екземпляр доказва, че куките са обвързани с **екземпляра**, а не с класа. Всеки 
          компонент има свой собствен <code class="code">#id</code> и свои собствени броячи. Този екземпляр казва 
          <code class="code">projected marker found: no</code>, защото е празен — нищо не е подадено 
          в неговия <code class="code">&lt;ng-content&gt;</code>, така че заявката <code class="code">@ContentChild(ProjMarker)</code> 
          остава празна.
        </p>
      </div>
    </div>

    @if (show()) {
      <app-hook-log [topicId]="topicId()" [ticks]="tick()">
        <span appProj>projected into &lt;ng-content&gt;</span>
      </app-hook-log>
    }

    @if (show() && second()) {
      <app-hook-log [topicId]="'other-' + topicId()" [ticks]="tick()" />
    }

    <h2>Expected order on creation</h2>
    <pre>
constructor → DestroyRef registered → afterNextRender / afterEveryRender / afterRenderEffect registered
ngOnChanges → ngOnInit → ngDoCheck
ngAfterContentInit → ngAfterContentChecked
ngAfterViewInit   ← own DOM exists from here
ngAfterViewChecked
afterRenderEffect → afterNextRender → afterEveryRender   (after the browser paints)

every later change:  ngDoCheck → ngAfterContentChecked → ngAfterViewChecked → afterRenderEffect → afterEveryRender

on destroy:          ngOnDestroy → DestroyRef.onDestroy()
    </pre>
  `,
  styles: [
    `
      :host {
        display: block;
        max-width: 46rem;
      }
      .hint {
        color: #666;
      }
      .controls {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
        gap: 0.75rem;
        margin: 1rem 0 1.5rem;
      }
      .control {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 0.45rem;
        border: 1px solid #ececec;
        border-radius: 0.5rem;
        padding: 0.65rem 0.7rem;
        background: #fff;
      }
      .why {
        margin: 0;
        font-size: 0.8rem;
        line-height: 1.5;
        color: #444;
      }
      .why code {
        background: #f3f4f6;
        padding: 0.05rem 0.25rem;
        border-radius: 0.25rem;
        font-size: 0.75rem;
      }
      .hint code {
        background: #f3f4f6;
        padding: 0.05rem 0.25rem;
        border-radius: 0.25rem;
        font-size: 0.8rem;
      }
      button {
        padding: 0.4rem 0.7rem;
        border: 1px solid #ccc;
        border-radius: 0.4rem;
        background: #fff;
        cursor: pointer;
      }
      button:hover {
        border-color: #1a73e8;
      }
      app-hook-log + app-hook-log {
        margin-top: 0.75rem;
        display: block;
      }
      pre {
        background: #f6f8fa;
        padding: 1rem;
        border-radius: 0.5rem;
        overflow-x: auto;
        font-size: 0.8rem;
        line-height: 1.5;
      }
    `,
  ],
})
export class LifecycleComponent {
  protected readonly topicId = signal('a-fundamentals');
  protected readonly tick = signal(0);
  protected readonly show = signal(true);
  protected readonly second = signal(false);

  protected changeInput(): void {
    this.topicId.update((id) => (id === 'a-fundamentals' ? 'c-guards' : 'a-fundamentals'));
  }

  protected addSecond(): void {
    this.second.set(!this.second());
  }
}
