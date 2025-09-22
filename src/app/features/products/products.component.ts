import { Component, OnInit } from '@angular/core';
import { ProductCardComponent } from "../../shared/componants/product-card/product-card.component";
import { Product } from '../../core/models/api.interface';
import { ProductService } from '../../core/services/product.services';


@Component({
  selector: 'app-products',
  imports: [ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit{

   isloding = false;
   products: Product[] = [];


   constructor(private productService: ProductService) {}

ngOnInit(): void {
        this.getAllProducts();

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


}
