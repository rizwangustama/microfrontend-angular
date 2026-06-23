import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div style="padding:1.5rem">
      <h2>User List</h2>
      <ul>
        @for (u of users(); track u.id) {
          <li>
            <a [routerLink]="u.id">{{ u.name }}</a>
          </li>
        }
      </ul>
    </div>
  `
})
export class UserListComponent {
  protected readonly users = signal([
    { id: '1', name: 'Alice' },
    { id: '2', name: 'Bob' },
    { id: '3', name: 'Charlie' },
  ]);
}
