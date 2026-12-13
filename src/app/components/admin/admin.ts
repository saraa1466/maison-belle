import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCalendarDays, faUsers, faSpa } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin {
  faCalendarDays = faCalendarDays;
  faUsers = faUsers;
  faSpa = faSpa;

  uredi(storitev: string) {
    alert('Urejanje storitve: ' + storitev);
  }

  izbrisi(storitev: string) {
    confirm('Ali želite izbrisati storitev ' + storitev + '?');
  }
}
