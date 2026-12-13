import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Booking } from './components/booking/booking';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { MyAppointments } from './components/my-appointments/my-appointments';
import { Admin } from './components/admin/admin';
import { strankaGuard, adminGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'rezervacija', component: Booking },
  { path: 'prijava', component: Login },
  { path: 'registracija', component: Register },
  {
    path: 'moje-rezervacije',
    component: MyAppointments,
    canActivate: [strankaGuard],
  },
  {
    path: 'admin',
    component: Admin,
    canActivate: [adminGuard],
  },
];
