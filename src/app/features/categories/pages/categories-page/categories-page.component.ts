import { Component, inject, OnInit } from '@angular/core';
import { CategoriesService } from '../../services/categories.service';
import { SectionHeaderComponent } from "../../../../shared/section-header/section-header.component";
import { LoadingSpinnerComponent } from "../../../../shared/loading-spinner/loading-spinner.component";
import { Router } from '@angular/router';

@Component({
  selector: 'app-categories-page',
  imports: [SectionHeaderComponent, LoadingSpinnerComponent],
  templateUrl: './categories-page.component.html',
  styleUrl: './categories-page.component.css',
})
export class CategoriesPageComponent implements OnInit{

public readonly categoriesServices = inject (CategoriesService);
public readonly router = inject (Router)

  ngOnInit(): void {
this.getAllCategories() 
 }
  getAllCategories() {
this.categoriesServices.getAllCategories()  }


goToCategory(categoryId: string) {
  this.router.navigate(['/products'], {
    queryParams: {
      category: categoryId
    }
  });
}
}