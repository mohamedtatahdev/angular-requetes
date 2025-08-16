import {Component, inject, signal} from '@angular/core';
import { TodoFormComponent } from './todo-form.component';
import { TodosListComponent } from './todos-list.component';
import {Todo, TodoForm} from '../shared/interfaces';
import {TodosService} from '../shared/services/todos.service';

@Component({
  selector: 'app-todo-container',
  imports: [TodoFormComponent, TodosListComponent],
  template: `
<!--    $event = newTodo (la valeur émise par l’enfant).-->
    <app-todo-form (addTodo)="addTodo($event)"/>
    <app-todos-list (toggleTodo)="toggleTodo($event)" [todosList]="todosList()" />
  `,
  styles: `
    :host { padding: 32px; }
  `,
})
export class TodoContainerComponent {
  todosList = signal<Todo[]>([]);
  todosService = inject(TodosService);

  //met a jour le signal
  addTodo(todo: TodoForm) {
    this.todosService.addTodo(todo);
  }
  toggleTodo(todoId: string){
    this.todosList.update((todos) => todos.map((todo) => {
      if(todoId === todo._id){
        return {
          ...todo,
          done: !todo.done
        }
      } else {
       return todo;
      }
    })
    );
  }
}
