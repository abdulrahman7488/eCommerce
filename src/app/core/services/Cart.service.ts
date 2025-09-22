import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CartRespons } from '../models/api.interface';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private baseUrl = 'https://ecommerce.routemisr.com/api/v1/cart';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('userToken') || '';
    console.log("📌 Token sent to API:", token);
    return new HttpHeaders({
      token: token   // ✅ زي ما مكتوب في Postman
    });
  }

  // 1️⃣ إضافة منتج
  addToCart(productId: string): Observable<any> {
    return this.http.post(
      this.baseUrl,
      { productId },
      { headers: this.getHeaders() }
    );
  }

  // 2️⃣ جلب محتوى الكارت
  getCart(): Observable<CartRespons> {
    return this.http.get<CartRespons>(this.baseUrl, { headers: this.getHeaders() });
  }

  // 3️⃣ تحديث الكمية
  updateCart(productId: string, count: number): Observable<CartRespons> {
    return this.http.put<CartRespons>(
      `${this.baseUrl}/${productId}`,
      { count },
      { headers: this.getHeaders() }
    );
  }

  // 4️⃣ حذف منتج
  removeItem(productId: string): Observable<CartRespons> {
    return this.http.delete<CartRespons>(
      `${this.baseUrl}/${productId}`,
      { headers: this.getHeaders() }
    );
  }

  // 5️⃣ تفريغ الكارت
  clearCart(): Observable<any> {
    return this.http.delete(this.baseUrl, { headers: this.getHeaders() });
  }
}
