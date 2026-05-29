import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SaleService {
  private apiUrl = 'http://localhost:8080/gateway/sale';
  private salesSubject = new BehaviorSubject<any[]>([]);
  sales$ = this.salesSubject.asObservable();

  constructor(private http: HttpClient, private authService: AuthService) {}

  loadInitialSales() {
    const headers = new HttpHeaders({
      'Authorization': this.authService.getAuthHeader()
    });

    this.http.get<any>(this.apiUrl, {
      params: { page: 0, size: 50, sort: 'ID', direction: 'ASC' },
      headers
    }).subscribe({
      next: (result) => {
        this.salesSubject.next(result.content);
      },
      error: (err) => console.error('Error al cargar ventas:', err)
    });
  }

  cancelSale(id: string, referencia: string): Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': this.authService.getAuthHeader()
    });

    const body = { id, referencia, estatus: 'cancelar' };
    return this.http.patch<any>(`${this.apiUrl}/${id}`, body, { headers });
  }

  saveSale(sale: any): Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': this.authService.getAuthHeader()
    });

    return this.http.post<any>(`${this.apiUrl}`, sale, { headers });
  }
}
