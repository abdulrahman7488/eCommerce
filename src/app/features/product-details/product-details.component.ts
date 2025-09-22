import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../core/services/product.services';
import { Product } from '../../core/models/api.interface';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { ShortenPipe } from '../../shared/pipes/shorten-pipe';
import { EgpCurrencyPipe } from '../../shared/pipes/egp-currency-pipe';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CarouselModule,EgpCurrencyPipe,ShortenPipe],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {
  product: Product | null = null;
  loading: boolean = false; // 👈 حالة التحميل

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.getProductDetails(id);
      }
    });
  }

  getProductDetails(id: string) {
    this.loading = true; // 👈 يبدأ التحميل
    this.productService.getspecificProduct(id).subscribe({
      next: (response) => {
        this.product = response.data;
        this.loading = false; // 👈 يوقف التحميل
      },
      error: (error) => {
        console.error(error);
        this.loading = false; // 👈 برضه يوقف التحميل لو فيه خطأ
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
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 4
      }
    },
    nav: true
  }

}
