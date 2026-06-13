import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RegisterDto, UserControllerService } from '../../openapi-client';
import { RouterLink, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  registerForm;
  failedIsVisible = true;
  passwordCheck = true;

  constructor(
    private fb: FormBuilder,
    private userControllerService: UserControllerService,
    private router: Router,
    private toastr: ToastrService,
  ) {
    this.registerForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(255)]],
      lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(255)]],
      street: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(255)]],
      zip: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(10)]],
      city: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(255)]],
      country: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(2)]],
      phone: ['', [Validators.minLength(0), Validators.maxLength(15)]],
      mobilePhone: ['', [Validators.minLength(0), Validators.maxLength(15)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.pattern('^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=]).*$')]],
      passwordconfirm: ['', [Validators.required]],
    });
  }

  submit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    if (this.registerForm.value.passwordconfirm !== this.registerForm.value.password) {
      this.passwordCheck = false;
      this.toastr.warning('Die Passwörter stimmen nicht überein', 'Passwort');
      return;
    } else {
      this.passwordCheck = true;
    }

    const dto: RegisterDto = {
      firstName: this.registerForm.value.firstName!,
      lastName: this.registerForm.value.lastName!,
      street: this.registerForm.value.street!,
      zip: this.registerForm.value.zip!,
      city: this.registerForm.value.city!,
      country: this.registerForm.value.country!,
      phone: this.registerForm.value.phone ?? '',
      mobilePhone: this.registerForm.value.mobilePhone ?? '',
      email: this.registerForm.value.email!,
      password: this.registerForm.value.password!,
    };

    this.userControllerService.registerWithoutAdminRights(dto).subscribe({
      next: () => {
        this.failedIsVisible = false;
        this.toastr.success('Account wurde erfolgreich erstellt', 'Registrierung');
        this.router.navigate(['/auth/login']);
      },
      error: (error) => {
        console.error(error);
        this.failedIsVisible = true;
        this.toastr.error('Registrierung fehlgeschlagen', 'Fehler');
      },
    });
  }
}
