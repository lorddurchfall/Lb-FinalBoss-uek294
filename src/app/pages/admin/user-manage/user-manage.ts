import { Component, inject, signal } from '@angular/core';
import { UserControllerService, UserShowDto } from '../../../openapi-client';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-user-manage',
  standalone: true,
  imports: [MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './user-manage.html',
  styleUrl: './user-manage.scss'
})
export class UserManage {
  users = signal<UserShowDto[]>([]);
  promotingId = signal<number | null>(null);
  displayedColumns: string[] = ['name', 'actions'];
  private userService = inject(UserControllerService);
  private toastr = inject(ToastrService);

  constructor() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        this.users.set(data);
      },
      error: (error) => {
        console.error('Fehler beim Laden der User:', error);
      }
    });
  }

  promoteUser(user: UserShowDto) {
    if (!user.id) {
      return;
    }

    this.promotingId.set(user.id);

    this.userService.promoteUser(user.id).subscribe({
      next: () => {
        console.log('User wurde promoted');
        this.toastr.success('User wurde erfolgreich zum Admin gemacht', 'Promoted');
        this.loadUsers();
        this.promotingId.set(null);
      },
      error: (error) => {
        console.error('Fehler beim Promoten:', error);
        this.toastr.error('User konnte nicht promoted werden', 'Fehler');
        this.promotingId.set(null);
      }
    });
  }
}
