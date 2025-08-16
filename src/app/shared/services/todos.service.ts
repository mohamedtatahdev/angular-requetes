import { Injectable } from '@angular/core';
import {TodoForm} from '../interfaces';

@Injectable({
  providedIn: 'root'
})
export class TodosService {
  //cree l'url
  BASE_URL: string = 'https://restapi.fr/api/atodos';

  constructor() { }

  //Post
  // cree interface todoform sans id car au moment de persister il n'y a pas d'id
  async addTodo(todo: TodoForm) {
    try {
     const response = await fetch(this.BASE_URL, {
        method: 'POST',
        body: JSON.stringify(todo),
        headers: {
          'Content-Type': 'application/json'
        }
      });
     const body = await response.json();
     if (response.ok) {
       return response.json();
     } else {
          throw new Error('OOps');
     }

    } catch (e) {
      throw new Error('OOps');

    }
  }
}
