import { Product, Category } from './../models/api.interface';
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

export interface CategoryResponse {
  data: Category[];
  results: number;
  metadata: {
    currentPage: number;
    numberOfPages: number;
  };
}

@Injectable({ 
  providedIn: 'root'
})
export class CategoryService {

  constructor(private http: HttpClient) {}

  getCategories({ limit, page }: { limit: number; page: number }): Observable<CategoryResponse> {
    return this.http.get<CategoryResponse>(
      `https://ecommerce.routemisr.com/api/v1/categories?limit=${limit}&page=${page}`
    );
  }

  getspecificCategory(id: string): Observable<{ data: Category }> {
    return this.http.get<{ data: Category }>(
      `https://ecommerce.routemisr.com/api/v1/categories/${id}`
    );
  }

}
