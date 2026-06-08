import { Component, inject, OnInit, signal } from '@angular/core';
import { allProducts, IAllProductsResponse } from '../../../home/interfaces/IAllProductsResponse';
import { CardProductsComponent } from "../../card-products/card-products.component";
import { SectionHeaderComponent } from "../../../../shared/section-header/section-header.component";
import { LoadingSpinnerComponent } from "../../../../shared/loading-spinner/loading-spinner.component";
import { ProductsService } from '../../services/products.service';
import {NgxPaginationModule} from 'ngx-pagination'; 
import { ActivatedRoute, Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BrandsService } from '../../../brands/services/brands.service';
import { filterPipe } from '../../../../shared/pipes/filter.pipe';
import { FormsModule } from '@angular/forms';




@Component({
  selector: 'app-products-page',
  imports: [FormsModule, CardProductsComponent, SectionHeaderComponent, LoadingSpinnerComponent, NgxPaginationModule, RouterModule, filterPipe],
  templateUrl: './products-page.component.html',
  styleUrl: './products-page.component.css',
})
export class ProductsPageComponent implements OnInit{
 
  categoryId: string | null = null;
  brandId: string | null = null;

  allProductsList = signal<allProducts[]>([]); 
  searchText = ''; 



  public readonly productsService = inject(ProductsService);
  public readonly brandsService = inject(BrandsService);
  public readonly viewPortScroller = inject (ViewportScroller);
  public readonly activatedRoute = inject(ActivatedRoute);
  public readonly router = inject(Router);

  page=1
  limit=15

  constructor(){
    const page = +this.activatedRoute.snapshot.queryParamMap.get('page')!;
    this.page= page? page:1;
    

  }



   ngOnInit(): void {
  this.activatedRoute.queryParams.subscribe(params => {
    this.categoryId = params['category'];
    this.brandId = params['brand'];

    if (this.categoryId) {
      this.getProductsByCategory();
    } 
    else if (this.brandId) {
      this.getProductsByBrand();
    } 
    else {
      this.getAllProducts();
    }
  });



   }

  getAllProducts() {
this.productsService.getAllProducts(this.page, this.limit);
  }

  
  pageChanged(event: number): void {
  this.page = event;

  if (this.categoryId) {
    this.getProductsByCategory();
      this.viewPortScroller.scrollToPosition([0,0], { behavior: 'smooth' });

  } else {
    this.getAllProducts();
  }

  this.viewPortScroller.scrollToPosition([0,0], { behavior: 'smooth' });

  this.router.navigate([], {
    queryParams: {
      page: this.page,
      category: this.categoryId 
      
    },
    queryParamsHandling: 'merge'
  });
}
 

getProductsByCategory(): void {
  this.productsService
    .getProductsByCategory(this.categoryId!, this.page, this.limit)
    .subscribe({
      next: (response) => {
        this.productsService.allproducts.set(response.data);
        this.productsService.totalProducts.set(response.results);
      }
    });
}

getProductsByBrand(): void {
  this.brandsService
    .getProductsByBrand(this.brandId!, this.page, this.limit)
    .subscribe({
      next: (response) => {
        this.productsService.allproducts.set(response.data);
        this.productsService.totalProducts.set(response.results);
      }
    });
}

}


