import { Component, input, output } from '@angular/core';
import { Button } from 'primeng/button';
import { ButtonVariant } from '../../models';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [Button],
  templateUrl: './app-button.component.html',
  styleUrl: './app-button.component.scss',
})
export class AppButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly disabled = input(false);
  readonly clicked = output<void>();
}
