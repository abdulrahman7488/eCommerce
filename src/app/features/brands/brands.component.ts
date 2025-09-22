import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-brands',
  imports: [],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css'
})
export class BrandsComponent {

   brands: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getBrands();
  }

  getBrands() {
    this.http.get<any>('https://ecommerce.routemisr.com/api/v1/brands')
      .subscribe(res => {
        this.brands = res.data;
        console.log("Brands:", this.brands);
      });
  }
}
