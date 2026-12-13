import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  email = '';
  geslo = '';

  constructor(
    private router: Router,
    private auth: Auth,
  ) {}

  prijava() {
    if (this.email === '' || this.geslo === '') {
      alert('Izpolnite vsa polja.');
    } else if (this.email === 'admin@maisonbelle.si' && this.geslo === 'admin123') {
      this.auth.prijava('admin');
      this.router.navigate(['/admin']);
    } else {
      this.auth.prijava('stranka');
      this.router.navigate(['/moje-rezervacije']);
    }
  }
}
