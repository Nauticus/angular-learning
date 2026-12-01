import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-toggle',
  template: `
    <label class="toggle">
      <input type="checkbox" [checked]="checked()" (change)="onChange($event)" />
      <span>{{ label() }}</span>
    </label>
  `,
  styles: [
    `
      .toggle {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        cursor: pointer;
      }
    `,
  ],
})
export class ToggleComponent {
  checked = model(false);
  label = input.required<string>();
  onChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.checked.set(input.checked);
  }
}
