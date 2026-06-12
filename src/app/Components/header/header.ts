import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/authentication/AuthService';
import { RoleService } from '../../services/authentication/RoleService';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {

  loginOpen = signal(false);
  adminOpen = signal(false);

  constructor(
    public authService: AuthService,
    public roleService: RoleService
  ) {}

  toggleLogin() {
    this.loginOpen.update(value => !value);
    this.adminOpen.set(false);
  }

  toggleAdmin() {
    this.adminOpen.update(value => !value);
    this.loginOpen.set(false);
  }

  logout() {
    this.authService.logout();
  }
}
