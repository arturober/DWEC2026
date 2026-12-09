import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../interfaces/product';
import { ProductForm } from '../product-form/product-form';
import { ProductItem } from '../product-item/product-item';
import { ProductsService } from '../services/products-service';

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

  protected productsService = inject(ProductsService);

  constructor() {
    effect(() => console.log(`Las imágenes se muestran: ${this.showImage()}`));
    this.products.set(this.productsService.getProducts());
  }

  protected toggleImage() {
    this.showImage.update((show) => !show);
  }

  protected addProduct(product: Product) {
    this.products.update((products) => products.concat(product));
  }

  protected deleteProduct(product: Product) {
    this.products.update(products => products.filter(p => p !== product));
  }
}
