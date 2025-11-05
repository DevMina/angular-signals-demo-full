import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-todo',
  template: `
    <div class="todo">
      <h2>Signal-based Todo List</h2>
      <input [(ngModel)]="newTodo" placeholder="Add todo" />
      <button (click)="addTodo()">Add</button>
      <ul>
        <li *ngFor="let item of todos()">{{ item }}</li>
      </ul>
    </div>
  `,
  styles: ['.todo { width: 300px; margin: auto; } input { width: 70%; } button { margin-left: 5px; }']
})
export class TodoComponent {
  todos = signal<string[]>([]);
  newTodo = '';

  addTodo() {
    if (this.newTodo.trim()) {
      this.todos.update(list => [...list, this.newTodo.trim()]);
      this.newTodo = '';
    }
  }
}
