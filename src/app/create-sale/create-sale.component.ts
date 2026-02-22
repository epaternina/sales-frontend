import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CatalogService } from '../services/catalog.service';
import { SalesService } from '../services/sales.service';
import { Product } from '../models/product.model';
import { Customer } from '../models/customer.model';
import { SaleItem } from '../models/sale.model';

@Component({
  selector: 'app-create-sale',
  templateUrl: './create-sale.component.html',
  styleUrls: ['./create-sale.component.css']
})
export class CreateSaleComponent implements OnInit {
  customers: Customer[] = [];
  products: Product[] = [];
  cart: { product: Product; quantity: number }[] = [];

  selectedCustomerId: number = 0;
  selectedProductId: number = 0;
  quantity: number = 1;

  errorMessage: string = '';

  constructor(
    private catalogService: CatalogService,
    private salesService: SalesService,
    private router: Router
  ) {}

  ngOnInit() {
    this.catalogService.getCustomers().subscribe(
      data => this.customers = data,
      err => this.errorMessage = 'Error al cargar clientes.'
    );

    this.catalogService.getProducts().subscribe(
      data => this.products = data,
      err => this.errorMessage = 'Error al cargar productos.'
    );
  }

  addToCart() {
    if (!this.selectedProductId || this.quantity <= 0) {
      this.errorMessage = 'Selecciona un producto y una cantidad válida.';
      return;
    }

    const product = this.products.find(p => p.productId == this.selectedProductId);
    const existing = this.cart.find(c => c.product.productId == this.selectedProductId);

    if (existing) {
      existing.quantity += this.quantity;
    } else {
      this.cart.push({ product, quantity: this.quantity });
    }

    this.errorMessage = '';
    this.selectedProductId = 0;
    this.quantity = 1;
  }

  removeFromCart(index: number) {
    this.cart.splice(index, 1);
  }

  getTotal(): number {
    return this.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  saveSale() {
    this.errorMessage = '';

    if (!this.selectedCustomerId) {
      this.errorMessage = 'Selecciona un cliente.';
      return;
    }

    if (this.cart.length === 0) {
      this.errorMessage = 'Agrega al menos un producto al carrito.';
      return;
    }

    const request = {
      customerId: Number(this.selectedCustomerId),
      items: this.cart.map(c => ({
        productId: c.product.productId,
        quantity: c.quantity
      }))
    };

    this.salesService.createSale(request).subscribe(
      res => {
        this.router.navigate(['/sales', res.saleId]);
      },
      err => this.errorMessage = 'Error al crear la venta. Intenta de nuevo.'
    );
  }
}