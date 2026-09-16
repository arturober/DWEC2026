import { DatePipe, UpperCasePipe } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, inject, input, output, signal } from '@angular/core';
import { Product } from '../interfaces/product';
import { IntlCurrencyPipe } from '../pipes/intl-currency-pipe';
import { StarRating } from '../star-rating/star-rating';
import { ProductsService } from '../services/products-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  imports: [UpperCasePipe, IntlCurrencyPipe, DatePipe, StarRating],
  selector: 'product-item',
  styleUrl: './product-item.css',
  templateUrl: './product-item.html',
})
export class ProductItem {
  product = input.required<Product>();
  showImage = input(true);
  deleted = output<void>();
  #productsService = inject(ProductsService);
  #destroyRef = inject(DestroyRef);
  #changeDetector = inject(ChangeDetectorRef);
  deleting = signal(false);

  deleteProduct() {
    this.deleting.set(true);
    this.#productsService
      .deleteProduct(this.product().id)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: () => this.deleted.emit(),
        error: () => alert('Error borrando producto')
      })
      .add(() => this.deleting.set(false)); // Se ejecuta tanto si hay error como si no
  }

  changeRating(rating: number) {
    const oldRating = this.product().rating;
    this.product().rating = rating;
    this.#productsService
      .changeRating(this.product().id, rating)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        error: () => {
          this.product().rating = oldRating;
          this.#changeDetector.markForCheck();
        },
      });
  }
}
