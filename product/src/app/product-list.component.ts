import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div style="padding:1.5rem">
      <h2>Product List</h2>
      <ul>
        @for (p of products(); track p.id) {
          <li>
            <a [routerLink]="p.id">{{ p.name }}</a>
          </li>
        }
      </ul>
    </div>
  `
})
export class ProductListComponent {
  protected readonly products = signal([
    { id: '1', name: 'Laptop' },
    { id: '2', name: 'Mouse' },
    { id: '3', name: 'Keyboard' },
  ]);
}
