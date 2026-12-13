import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../services/auth';

export function strankaGuard() {
  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.vloga() === 'stranka') {
    return true;
  } else {
    return router.createUrlTree(['/prijava']);
  }
}

export function adminGuard() {
  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.vloga() === 'admin') {
    return true;
  } else {
    return router.createUrlTree(['/prijava']);
  }
}
