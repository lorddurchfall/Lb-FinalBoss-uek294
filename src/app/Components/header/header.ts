import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {

  loginOpen = signal(false);

  toggleLogin() {
    this.loginOpen.set(!this.loginOpen());
  }

}
