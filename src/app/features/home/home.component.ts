import { CartService } from './../../core/services/Cart.service';
import { Component, OnInit } from '@angular/core';
import { ProductCardComponent } from "../../shared/componants/product-card/product-card.component";
import { ProductService } from '../../core/services/product.services';
import { CategoryService } from '../../core/services/catrgories.service';
import { Category, Product } from '../../core/models/api.interface';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ProductCardComponent, CarouselModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'] 
})
export class HomeComponent implements OnInit {

  isloding = false;
  products: Product[] = [];
  Categories: Category[] = [];  

  constructor(private productService: ProductService, private categoryService: CategoryService,private cartService:CartService) {}

  ngOnInit(): void {
    this.getAllProducts();
    this.getCategories();
  }

  getAllProducts(): void {
    this.isloding = true;
    this.productService.getAllProducts({ limit: 40, page: 1 }).subscribe({
      next: (response: any) => {
        console.log(response); 
        this.products = response.data; 
        this.isloding = false; 
      },
      error: (error: any) => {
        this.isloding = false;
        console.log(error);
      }
    });
  }


  getCategories(): void {
    this.categoryService.getCategories({ limit: 10, page: 1 }).subscribe({
      next: (response: any) => {
        console.log(response);
        this.Categories = response.data;
      },
      error: (error: any) => {
        console.log(error);
      }
    });
  }

    customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    autoplay: true,
    autoplayTimeout: 2000,
    autoplayHoverPause: true,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: { items: 2 },
      400: { items: 3 },
      740: { items: 4 },
      940: { items: 7 }
    },
    nav: true,
    margin: 10
  }


  
}
