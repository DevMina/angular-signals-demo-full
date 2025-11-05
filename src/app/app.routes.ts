import { Routes } from '@angular/router';
import { CounterComponent } from './counter/counter.component';
import { TodoComponent } from './todo/todo.component';
import { RxjsInteropComponent } from './rxjs-interop/rxjs-interop.component';

export const routes: Routes = [
  { path: '', component: CounterComponent },
  { path: 'counter', component: CounterComponent },
  { path: 'todo', component: TodoComponent },
  { path: 'rxjs', component: RxjsInteropComponent }
];
