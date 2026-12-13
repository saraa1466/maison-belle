import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppointmentCard } from '../appointment-card/appointment-card';

@Component({
  selector: 'app-my-appointments',
  standalone: true,
  imports: [RouterLink, AppointmentCard],
  templateUrl: './my-appointments.html',
  styleUrl: './my-appointments.scss',
})
export class MyAppointments {}
