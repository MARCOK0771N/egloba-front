import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SaleService } from '../../services/sale.service';
import * as CryptoJS from 'crypto-js';

@Component({
  selector: 'app-sale-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sale-form.component.html'
})
export class SaleFormComponent {
  operacion = '';
  importe = '';
  cliente = '';
  secreto = '';
  mensaje = '';

  constructor(private saleService: SaleService, private router: Router) {}

  private encryptAES(text: string, key: string): string {
    const keyUtf8 = CryptoJS.enc.Utf8.parse(key);
    const encrypted = CryptoJS.AES.encrypt(text, keyUtf8, {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7
    });
    return encrypted.toString();
  }

  registrar() {
    const key = 'claveSecreta1234';
    const encrypted = this.encryptAES(this.secreto, key);

    this.saleService.saveSale({
      operacion: this.operacion,
      importe: this.importe,
      cliente: this.cliente,
      secreto: encrypted
    }).subscribe({
      next: () => {
        this.mensaje = 'Operación registrada correctamente.';
        this.saleService.loadInitialSales();
        this.router.navigate(['/sales']);
      },
      error: (err: any) => {
        console.error('Error al registrar operación:', err);
        this.mensaje = 'Error al registrar operación.';
      }
    });
  }


  irAlListado() {
    this.router.navigate(['/sales']);
  }
}
