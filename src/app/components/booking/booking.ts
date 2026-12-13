import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './booking.html',
  styleUrl: './booking.scss',
})
export class Booking {
  ime = '';
  priimek = '';
  email = '';
  telefon = '';
  storitev = '';
  datum = '';
  ura = '';

  rezerviraj() {
    if (
      this.ime.trim() === '' ||
      this.priimek.trim() === '' ||
      this.email.trim() === '' ||
      this.telefon.trim() === '' ||
      this.storitev === '' ||
      this.datum === '' ||
      this.ura === ''
    ) {
      alert('Prosimo, izpolnite vsa polja.');
      return;
    }

    if (new Date(this.datum + 'T' + this.ura) <= new Date()) {
      alert('Izberite termin v prihodnosti.');
      return;
    }

    alert(
      'Poskusna rezervacija je uspešna!\n' +
        'Ime: ' +
        this.ime +
        ' ' +
        this.priimek +
        '\n' +
        'Storitev: ' +
        this.storitev +
        '\n' +
        'Datum: ' +
        this.datum +
        '\n' +
        'Ura: ' +
        this.ura,
    );

    this.ime = '';
    this.priimek = '';
    this.email = '';
    this.telefon = '';
    this.storitev = '';
    this.datum = '';
    this.ura = '';
  }
}
