import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CreateSaleRequest, SaleDetail } from '../models/sale.model';

@Injectable({
  providedIn: 'root'
})
export class SalesService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  createSale(request: CreateSaleRequest): Observable<{ saleId: number }> {
    return this.http.post<{ saleId: number }>(`${this.apiUrl}/sales`, request);
  }

  getSaleById(id: number): Observable<SaleDetail> {
    return this.http.get<SaleDetail>(`${this.apiUrl}/sales/${id}`);
  }
}