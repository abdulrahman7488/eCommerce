import { CartRespons } from '../../core/models/api.interface';
import { CartService } from './../../core/services/Cart.service';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {

  cartData: CartRespons | null = null;

  constructor(private CartService: CartService) {}

  ngOnInit(): void {
    this.getCart();   // ✅ استدعاء عند فتح الصفحة
  }

  getCart() {
    this.CartService.getCart().subscribe({
      next: (res) => {
        console.log(res, "cart");
        this.cartData = res;
      },
      error: (err) => {
        console.log(err, "error");
      }
    })
  }

  updateProductCount(id: string, count: number) {
    this.CartService.updateCart(id, count).subscribe({
      next: (res) => {
        console.log(res);
        this.cartData = res;
      },
      error: (err) => {
        console.log(err, "erorr");
      }
    })
  }

  deleteProduct(id: string) {
    this.CartService.removeItem(id).subscribe({
      next: (res) => {
        this.cartData = res;
        console.log(res)
      },
      error: (err) => {
        console.log(err, "error")
      }
    })
  }
}
