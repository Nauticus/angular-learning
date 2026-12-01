import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, signal } from '@angular/core';
import { ToggleComponent } from './toggle';

@Component({
  imports: [ToggleComponent],
  template: `<app-toggle label="Dark mode" [(checked)]="checked"></app-toggle>`,
})
class TestParentComponent {
  checked = signal(false);
}

describe('ToggleComponent', () => {
  let fixture: ComponentFixture<TestParentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestParentComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestParentComponent);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should propagate changes to the parent', () => {
    const parent = fixture.componentInstance;

    const checkbox = fixture.nativeElement.querySelector(
      'input[type="checkbox"]',
    ) as HTMLInputElement;
    expect(checkbox).toBeTruthy();
    expect(parent.checked()).toBe(false);

    checkbox.click();
    fixture.detectChanges();

    expect(parent.checked()).toBe(true);
    expect(checkbox.checked).toBe(true);
  });
});
