import { Component, output, signal } from '@angular/core';
import { Product } from '../interfaces/product';
import { FormsModule, NgForm } from '@angular/forms';
import { EncodeBase64 } from '../directives/encode-base64';

@Component({
  imports: [FormsModule, EncodeBase64],
  selector: 'product-form',
  styleUrl: './product-form.css',
  templateUrl: './product-form.html',
})
export class ProductForm {
  protected add = output<Product>();

  protected newProduct = signal<Product>({
    description: '',
    available: '',
    imageUrl: '',
    rating: 1,
    price: 0,
  });

  protected setImage(imageBase64: string) {
    this.newProduct.update((product) => ({ ...product, imageUrl: imageBase64 }));
  }

  addProduct(form: NgForm) {
    this.add.emit({...this.newProduct()});
    form.resetForm();
    this.newProduct.update((product) => ({ ...product, imageUrl: '' }));
  }
}
