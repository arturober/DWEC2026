import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { map, Observable } from 'rxjs';
import {
  Product,
  ProductInsert,
  ProductsResponse,
  SingleProductResponse,
} from '../interfaces/product';

@Service()
export class ProductsService {
  #productsUrl = 'http://localhost:3000/products';
  #http = inject(HttpClient);

  getProducts(): Observable<Product[]> {
    return this.#http.get<ProductsResponse>(this.#productsUrl).pipe(map((r) => r.products));
  }

  changeRating(idProduct: number, rating: number): Observable<void> {
    return this.#http.put<void>(`${this.#productsUrl}/${idProduct}/rating`, {
      rating: rating,
    });
  }

  insertProduct(product: ProductInsert): Observable<Product> {
    return this.#http
      .post<SingleProductResponse>(this.#productsUrl, product)
      .pipe(map((resp) => resp.product));
  }

  deleteProduct(id: number): Observable<void> {
    return this.#http.delete<void>(`${this.#productsUrl}/${id}`);
  }
}
