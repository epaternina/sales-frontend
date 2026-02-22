import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Product } from '../models/product.model';
import { Customer } from '../models/customer.model';
import { CreateCustomerRequest } from '../models/create-customer-request.model';
import { CreateProductRequest } from '../models/create-product-request.model';

@Injectable({
  providedIn: 'root'
})
export class CatalogService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products`);
  }

  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.apiUrl}/customers`);
  }

  createCustomer(request: CreateCustomerRequest): Observable<{ customerId: number }> {
  return this.http.post<{ customerId: number }>(`${this.apiUrl}/customers`, request);
  }

createProduct(request: CreateProductRequest): Observable<{ productId: number }> {
  return this.http.post<{ productId: number }>(`${this.apiUrl}/products`, request);
  }

}