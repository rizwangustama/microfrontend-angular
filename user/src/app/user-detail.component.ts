import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div style="padding:1.5rem">
      <h2>User Detail</h2>
      <p>User ID: {{ id }}</p>
      <a routerLink="/users">Back to list</a>
    </div>
  `
})
export class UserDetailComponent {
  protected id: string | null = null;

  constructor(route: ActivatedRoute) {
    this.id = route.snapshot.paramMap.get('id');
  }
}
