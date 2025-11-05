import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <div class="counter">
      <h2>Count: {{ count() }}</h2>
      <button (click)="increment()">Increment</button>
      <button (click)="decrement()">Decrement</button>
    </div>
  `,
  styles: ['.counter { text-align: center; margin: 2rem; } button { margin: 0 0.5rem; }']
})
export class CounterComponent {
  count = signal(0);

  increment() { this.count.update(c => c + 1); }
  decrement() { this.count.update(c => c - 1); }
}
