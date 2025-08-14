import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users: User[] = [
    { id: 1, name: 'Иван Иванов', email: 'ivan.ivanov@example.com', active: true },
    { id: 2, name: 'Анна Петрова', email: 'anna.petrova@example.com', active: true },
    { id: 3, name: 'Сергей Сидоров', email: 'sergey.sidorov@example.com', active: false },
    { id: 4, name: 'Мария Козлова', email: 'maria.kozlova@example.com', active: true },
    { id: 5, name: 'Алексей Морозов', email: 'alexey.morozov@example.com', active: false },
    { id: 6, name: 'Елена Волкова', email: 'elena.volkova@example.com', active: true },
    { id: 7, name: 'Дмитрий Новиков', email: 'dmitriy.novikov@example.com', active: false },
    { id: 8, name: 'Ольга Смирнова', email: 'olga.smirnova@example.com', active: true }
  ];

  constructor() { }

  getUsers(): Observable<User[]> {
    return of(this.users);
  }

  getUserById(id: number): Observable<User | undefined> {
    const user = this.users.find(u => u.id === id);
    return of(user);
  }
}
