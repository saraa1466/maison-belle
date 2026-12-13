import { Component, Input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCalendarDays, faClock } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-appointment-card',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './appointment-card.html',
  styleUrl: './appointment-card.scss',
})
export class AppointmentCard {
  @Input() storitev = '';
  @Input() datum = '';
  @Input() ura = '';
  @Input() cena = '';
  @Input() status = '';

  faCalendarDays = faCalendarDays;
  faClock = faClock;
}
