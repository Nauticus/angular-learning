import { TestBed, ComponentFixture } from '@angular/core/testing';
import { vi } from 'vitest';

import { LifecycleComponent } from './lifecycle';

/**
 * Verifies the ORDER of the lifecycle hooks, by capturing the component's own
 * console.log output. This is the test you write when the feature IS the order.
 */
describe('component lifecycle', () => {
  let fixture: ComponentFixture<LifecycleComponent>;
  let lines: string[];
  let spy: ReturnType<typeof vi.spyOn>;

  const indexOfHook = (hook: string): number => lines.findIndex((l) => l.includes(hook));

  beforeEach(() => {
    lines = [];
    spy = vi.spyOn(console, 'log').mockImplementation((...args: unknown[]) => {
      lines.push(String(args[0]));
    });

    TestBed.configureTestingModule({ imports: [LifecycleComponent] });
    fixture = TestBed.createComponent(LifecycleComponent);
  });

  afterEach(() => spy.mockRestore());

  it('runs the hooks in documented order on creation', () => {
    fixture.detectChanges();

    const order = [
      'constructor',
      'ngOnChanges',
      'ngOnInit',
      'ngDoCheck',
      'ngAfterContentInit',
      'ngAfterViewInit',
      'ngAfterViewChecked',
    ].map(indexOfHook);

    // every hook fired, and each one fired after the previous one
    expect(order.every((i) => i >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it('finds projected content at ngAfterContentInit', () => {
    fixture.detectChanges();
    expect(lines.some((l) => l.includes('ngAfterContentInit') && l.includes('found: yes'))).toBe(
      true,
    );
  });

  it('runs *Checked hooks again on a later change, but not ngOnInit', () => {
    fixture.detectChanges();
    lines = [];

    // bump a signal the child's template reads → the view is dirty → a real CD pass runs
    const bump = fixture.nativeElement.querySelectorAll('button')[1] as HTMLButtonElement;
    bump.click();
    fixture.detectChanges();

    expect(indexOfHook('ngDoCheck')).toBeGreaterThanOrEqual(0);
    expect(indexOfHook('ngAfterViewChecked')).toBeGreaterThanOrEqual(0);
    expect(indexOfHook('ngAfterContentInit')).toBe(-1); // "Init" hooks never repeat
    expect(indexOfHook('ngOnInit')).toBe(-1);
  });

  it('fires ngOnChanges when an input on the child changes', () => {
    fixture.detectChanges();
    lines = [];

    const buttons = fixture.nativeElement.querySelectorAll(
      'button',
    ) as NodeListOf<HTMLButtonElement>;
    buttons[0].click(); // "change topicId"
    fixture.detectChanges();

    expect(
      lines.some((l) => l.includes('ngOnChanges') && l.includes('a-fundamentals → c-guards')),
    ).toBe(true);
    expect(indexOfHook('ngOnInit')).toBe(-1); // changes ≠ init
  });

  it('fires ngOnDestroy and DestroyRef.onDestroy on destroy', () => {
    fixture.detectChanges();
    lines = [];

    const toggle = fixture.nativeElement.querySelector(
      '[data-testid="toggle"]',
    ) as HTMLButtonElement;
    toggle.click(); // show = false → child is removed
    fixture.detectChanges();

    expect(indexOfHook('ngOnDestroy')).toBeGreaterThanOrEqual(0);
    expect(indexOfHook('DestroyRef.onDestroy')).toBeGreaterThanOrEqual(0);
    expect(indexOfHook('ngOnDestroy')).toBeLessThan(indexOfHook('DestroyRef.onDestroy'));
  });
});
