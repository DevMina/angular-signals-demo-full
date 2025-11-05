import { Component } from '@angular/core';
import { signal, effect } from '@angular/core';
import { interval } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-rxjs-interop',
  template: `
    <div class="rxjs">
      <h2>RxJS Interop with Signals</h2>
      <p>Seconds elapsed: {{ seconds() }}</p>
    </div>
  `,
  styles: ['.rxjs { text-align: center; margin: 2rem; }']
})
export class RxjsInteropComponent {
  seconds = toSignal(interval(1000), { initialValue: 0 });

  constructor() {
    effect(() => {
      console.log('Seconds:', this.seconds());
    });
  }
}
