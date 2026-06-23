import { Component } from '@angular/core';
import { Card } from 'primeng/card';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [Card],
  templateUrl: './app-card.component.html',
  styleUrl: './app-card.component.scss',
})
export class AppCardComponent {}
