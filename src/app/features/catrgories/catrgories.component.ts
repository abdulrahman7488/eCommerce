import { Component } from '@angular/core';
import { CategoryService } from './../../core/services/catrgories.service';

@Component({
  selector: 'app-catrgories',
  imports: [],
  templateUrl: './catrgories.component.html',
  styleUrl: './catrgories.component.css'
})
export class CatrgoriesComponent {

   categories: any[] = [];

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getCategories({ limit: 40, page: 1}).subscribe({
      next: (res) => {
        this.categories = res.data;
        console.log('Categories:', this.categories);
      },
      error: (err) => {
        console.error('Error loading categories:', err);
      }
    });
  }
}
