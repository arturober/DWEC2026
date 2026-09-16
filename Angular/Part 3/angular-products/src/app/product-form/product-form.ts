import { Component, DestroyRef, inject, output, signal } from '@angular/core';
import { Product, ProductInsert } from '../interfaces/product';
import { FormsModule, NgForm } from '@angular/forms';
import { EncodeBase64 } from '../directives/encode-base64';
import { ProductsService } from '../services/products-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  imports: [FormsModule, EncodeBase64],
  selector: 'product-form',
  styleUrl: './product-form.css',
  templateUrl: './product-form.html',
})
export class ProductForm {
  #productsService = inject(ProductsService);
  #destroyRef = inject(DestroyRef);

  protected add = output<Product>();

  protected newProduct = signal<ProductInsert>({
    description: '',
    available: '',
    imageUrl: '',
    price: 0,
  });

  protected setImage(imageBase64: string) {
    this.newProduct.update((product) => ({ ...product, imageUrl: imageBase64 }));
  }

  addProduct(form: NgForm) {
    this.#productsService
      .insertProduct(this.newProduct())
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe(product => {
        this.add.emit(product);
        form.resetForm();
        this.newProduct.update((product) => ({ ...product, imageUrl: '' }));
      });
  }
}
