import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { SaleService } from '../../services/sale.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(private authService: AuthService, private saleService: SaleService, private router: Router) {}

  async login() {
    await this.authService.login(this.username, this.password);
    this.saleService.loadInitialSales();
    this.router.navigate(['/new-sale']);
  }
}
