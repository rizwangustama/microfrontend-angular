import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AppButtonComponent, AppCardComponent } from '@rizwangustama/shared-lib';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AppButtonComponent, AppCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly router = inject(Router);

  navigate(path: string) {
    this.router.navigate([path]);
  }
}
