import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div style="padding:1.5rem">
      <h2>Product Detail</h2>
      <p>Product ID: {{ id }}</p>
      <a routerLink="/products">Back to list</a>
    </div>
  `
})
export class ProductDetailComponent {
  protected id: string | null = null;

  constructor(route: ActivatedRoute) {
    this.id = route.snapshot.paramMap.get('id');
  }
}
