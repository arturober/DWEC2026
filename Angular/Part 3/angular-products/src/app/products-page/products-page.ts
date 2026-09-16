import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../interfaces/product';
import { ProductForm } from '../product-form/product-form';
import { ProductItem } from '../product-item/product-item';
import { ProductsService } from '../services/products-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  imports: [FormsModule, ProductItem, ProductForm],
  selector: 'products-page',
  styleUrl: './products-page.css',
  templateUrl: './products-page.html',
})
export class ProductsPage {
  protected products = signal<Product[]>([]);

  protected showImage = signal(true);
  protected search = signal('');

  protected productsFiltered = computed(() =>
    this.products().filter((p) =>
      p.description.toLocaleLowerCase().includes(this.search().toLocaleLowerCase()),
    ),
  );

  #productsService = inject(ProductsService);

  constructor() {
    this.#productsService.getProducts()
    .pipe(takeUntilDestroyed())
    .subscribe({
      next: (products) => this.products.set(products),
      error: (error) => console.error(error),
    });
    effect(() => console.log(`Las imágenes se muestran: ${this.showImage()}`));
  }

  protected toggleImage() {
    this.showImage.update((show) => !show);
  }

  protected addProduct(product: Product) {
    this.products.update((products) => products.concat(product));
  }

  protected deleteProduct(product: Product) {
    this.products.update((products) => products.filter((p) => p !== product));
  }
}
