import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SaleService } from '../../services/sale.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-sale-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sale-list.component.html',
})
export class SaleListComponent {
  sales$: Observable<any[]>;

  constructor(
    private saleService: SaleService,
    private router: Router,
  ) {
    this.sales$ = this.saleService.sales$;
  }

  ngOnInit() {
    this.sales$ = this.saleService.sales$;
    this.saleService.loadInitialSales();
  }

  cancelar(sale: any) {
    this.saleService.cancelSale(sale.id, sale.referencia).subscribe({
      next: () => {
        this.saleService.loadInitialSales();
      },
      error: (err: any) => console.error('Error al cancelar venta:', err),
    });
  }

  irAlRegistro() {
    this.router.navigate(['/new-sale']);
  }
}
