import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  ime = '';
  priimek = '';
  email = '';
  telefon = '';
  geslo = '';
  potrdiGeslo = '';

  registracija() {
    if (
      this.ime === '' ||
      this.priimek === '' ||
      this.email === '' ||
      this.telefon === '' ||
      this.geslo === '' ||
      this.potrdiGeslo === ''
    ) {
      alert('Izpolnite vsa polja.');
    } else if (this.geslo.length < 8) {
      alert('Geslo mora vsebovati vsaj 8 znakov.');
    } else if (this.geslo !== this.potrdiGeslo) {
      alert('Gesli se ne ujemata.');
    } else {
      alert('Poskusna registracija je uspešna.');
    }
  }
}
