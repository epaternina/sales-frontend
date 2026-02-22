export interface SaleItem {
  productId: number;
  quantity: number;
}

export interface CreateSaleRequest {
  customerId: number;
  items: SaleItem[];
}

export interface SaleItemDetail {
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface SaleDetail {
  saleId: number;
  customerName: string;
  total: number;
  saleDate: string;
  items: SaleItemDetail[];
}