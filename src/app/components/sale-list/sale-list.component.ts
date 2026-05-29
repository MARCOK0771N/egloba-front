import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SaleService } from '../../services/sale.service';

@Component({
  selector: 'app-sale-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sale-list.component.html'
})
export class SaleListComponent {
  sales: any[] = [];

  constructor(private saleService: SaleService, private router: Router) {}

  ngOnInit() {
    this.saleService.sales$.subscribe({
      next: (data) => {
        this.sales = data;
        console.log('Ventas visibles en HTML:', this.sales);
      }
    });
  }

  cancelar(sale: any) {
    this.saleService.cancelSale(sale.id, sale.referencia).subscribe({
      next: () => {
        this.saleService.loadInitialSales();
        this.router.navigate(['/new-sale']);
      },
      error: (err: any) => console.error('Error al cancelar venta:', err)
    });
  }
}
