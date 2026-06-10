import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserControllerService } from '../../openapi-client';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {

  private userService = inject(UserControllerService);

  firstName = '';
  lastName = '';
  street = '';
  zip = '';
  city = '';
  country = 'CH';
  phone = '';
  mobilePhone = '';
  email = '';
  password = '';

  register() {
    this.userService.register({
      firstName: this.firstName,
      lastName: this.lastName,
      street: this.street,
      zip: this.zip,
      city: this.city,
      country: this.country,
      phone: this.phone,
      mobilePhone: this.mobilePhone,
      email: this.email,
      password: this.password
    }).subscribe({
      next: () => {
        alert('Registrierung erfolgreich');
      },
      error: (err) => {
        console.log(err);
        alert('Registrierung fehlgeschlagen');
      }
    });
  }
}
