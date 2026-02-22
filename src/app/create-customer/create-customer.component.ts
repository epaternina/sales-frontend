import { Component } from '@angular/core';
import { CatalogService } from '../services/catalog.service';
import { CreateCustomerRequest } from '../models/create-customer-request.model';

@Component({
  selector: 'app-create-customer',
  templateUrl: './create-customer.component.html',
  styleUrls: ['./create-customer.component.css']
})
export class CreateCustomerComponent {
  request: CreateCustomerRequest = { fullName: '', email: '' };
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private catalogService: CatalogService) {}

  save() {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.request.fullName || !this.request.email) {
      this.errorMessage = 'Nombre y email son requeridos.';
      return;
    }

    this.catalogService.createCustomer(this.request).subscribe(
      res => {
        this.successMessage = `Cliente creado con ID: ${res.customerId}`;
        this.request = { fullName: '', email: '' };
      },
      err => this.errorMessage = 'Error al crear el cliente.'
    );
  }
}