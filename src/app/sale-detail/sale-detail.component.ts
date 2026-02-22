import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SalesService } from '../services/sales.service';
import { SaleDetail } from '../models/sale.model';

@Component({
  selector: 'app-sale-detail',
  templateUrl: './sale-detail.component.html',
  styleUrls: ['./sale-detail.component.css']
})
export class SaleDetailComponent implements OnInit {
  sale: SaleDetail;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private salesService: SalesService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.salesService.getSaleById(id).subscribe(
      data => this.sale = data,
      err => this.errorMessage = 'Error al cargar el detalle de la venta.'
    );
  }
}