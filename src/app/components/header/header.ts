import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faUser,
  faCalendarDays,
  faRightFromBracket,
  faGear,
} from '@fortawesome/free-solid-svg-icons';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, FontAwesomeModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  faUser = faUser;
  faCalendarDays = faCalendarDays;
  faRightFromBracket = faRightFromBracket;
  faGear = faGear;

  constructor(
    public auth: Auth,
    private router: Router,
  ) {}

  odjava() {
    this.auth.odjava();
    this.router.navigate(['/']);
  }
}
