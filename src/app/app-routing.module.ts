import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CreateSaleComponent } from './create-sale/create-sale.component';
import { SaleDetailComponent } from './sale-detail/sale-detail.component';
import { CreateCustomerComponent } from './create-customer/create-customer.component';
import { CreateProductComponent } from './create-product/create-product.component';

const routes: Routes = [
  { path: '', redirectTo: '/create-sale', pathMatch: 'full' },
  { path: 'create-sale', component: CreateSaleComponent },
  { path: 'sales/:id', component: SaleDetailComponent },
  { path: 'create-customer', component: CreateCustomerComponent },
  { path: 'create-product', component: CreateProductComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }