import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServiceCard } from '../service-card/service-card';
import { About } from '../about/about';
import { ReviewCard } from '../review-card/review-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, ServiceCard, About, ReviewCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
