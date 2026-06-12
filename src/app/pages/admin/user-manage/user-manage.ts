import { Component, inject, signal } from '@angular/core';
import { UserControllerService, UserShowDto } from '../../../openapi-client';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-user-manage',
  standalone: true,
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './user-manage.html',
  styleUrl: './user-manage.scss'
})
export class UserManage {

  users = signal<UserShowDto[]>([]);

  displayedColumns: string[] = ['name', 'actions'];

  private userService = inject(UserControllerService);

  constructor() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        this.users.set(data);
      }
    });
  }
}
