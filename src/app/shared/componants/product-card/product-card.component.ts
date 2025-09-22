import { Component, Input } from '@angular/core';
import { Product } from '../../../core/models/api.interface';
import { RouterModule } from '@angular/router';
import { CartService } from '../../../core/services/Cart.service';
import { CategoryService } from '../../../core/services/catrgories.service';
import { ProductService } from '../../../core/services/product.services';


@Component({
  selector: 'app-product-card',
  imports: [RouterModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {

  @Input()
   product: Product = {} as Product;    

constructor(private productService: ProductService, private categoryService: CategoryService,private cartService:CartService) {}

   addProductCart(pID : string){
     this.cartService.addToCart(pID).subscribe({
      next:(res)=>{
        console.log(res)
      },error:(err)=>{
        console.log(err,"error")
      }
     })
  }


}
