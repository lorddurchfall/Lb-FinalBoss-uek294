import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class RoleService {
  isAdmin = signal(false);

  constructor() {
    this.checkRole()
  }

  checkRole(): boolean {
    const token = localStorage.getItem('AUTH_TOKEN');
    if (token == null) {
      return false;
    }
    const [header, payload, signature] = token.split('.');
    const data = JSON.parse(atob(payload));
    if (data.roles?.includes("admin")) {
      this.isAdmin.set(true)
      return true;
    }
    this.isAdmin.set(false);
    return false;

  }
}
