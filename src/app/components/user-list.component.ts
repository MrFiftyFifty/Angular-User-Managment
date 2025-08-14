import { Component, OnInit } from '@angular/core';
import { UserService, User } from '../services/user.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  selectedUserId: number | null = null;
  searchTerm: string = '';
  statusFilter: string = 'all'; // all, active, inactive

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe(users => {
      this.users = users;
      this.applyFilters();
    });
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onStatusFilterChange(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = [...this.users];

    // Фильтр по имени
    if (this.searchTerm) {
      filtered = filtered.filter(user => 
        user.name.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }

    // Фильтр по статусу
    if (this.statusFilter === 'active') {
      filtered = filtered.filter(user => user.active);
    } else if (this.statusFilter === 'inactive') {
      filtered = filtered.filter(user => !user.active);
    }

    this.filteredUsers = filtered;
  }

  onUserClick(user: User): void {
    // Переключаем выбор: если тот же пользователь - убираем выбор, иначе выбираем нового
    this.selectedUserId = this.selectedUserId === user.id ? null : user.id;
  }
}
