import { Component } from '@angular/core';
import { CatalogService } from '../services/catalog.service';
import { CreateProductRequest } from '../models/create-product-request.model';

@Component({
  selector: 'app-create-product',
  templateUrl: './create-product.component.html',
  styleUrls: ['./create-product.component.css']
})
export class CreateProductComponent {
  request: CreateProductRequest = { name: '', price: 0 };
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private catalogService: CatalogService) {}

  save() {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.request.name || this.request.price <= 0) {
      this.errorMessage = 'Nombre y precio válido son requeridos.';
      return;
    }

    this.catalogService.createProduct(this.request).subscribe(
      res => {
        this.successMessage = `Producto creado con ID: ${res.productId}`;
        this.request = { name: '', price: 0 };
      },
      err => this.errorMessage = 'Error al crear el producto.'
    );
  }
}