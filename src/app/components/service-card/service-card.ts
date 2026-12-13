import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-service-card',
  styleUrl: './service-card.scss',
  templateUrl: './service-card.html',
})
export class ServiceCard {
  @Input() title = '';
  @Input() description = '';
  @Input() duration = '';
  @Input() price = '';
  @Input() image = '';
}
