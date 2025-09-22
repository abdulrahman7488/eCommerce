import { Product } from './../models/api.interface';
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";








@Injectable({ 

     providedIn: 'root'
    
    })


export class ProductService {


 
   constructor(private http: HttpClient) {}

   getAllProducts({limit = 40 , page = 1}: {limit: number, page: number}): Observable<Response> {
   return this.http.get<Response>(`https://ecommerce.routemisr.com/api/v1/products?limit=${limit}&page=${page}`);
}



getspecificProduct(id: string): Observable<{ data: Product }> {
   return this.http.get<{ data: Product }>(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
}

}