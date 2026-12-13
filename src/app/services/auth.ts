import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  vloga = signal(localStorage.getItem('vloga') || '');

  prijava(vloga: string) {
    this.vloga.set(vloga);
    localStorage.setItem('vloga', vloga);
  }

  odjava() {
    this.vloga.set('');
    localStorage.removeItem('vloga');
  }
}
