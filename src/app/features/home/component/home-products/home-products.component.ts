import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { allProducts, IAllProductsResponse } from '../../interfaces/IAllProductsResponse';
import { SectionHeaderComponent } from "../../../../shared/section-header/section-header.component";
import { CardProductsComponent } from '../../../products/card-products/card-products.component';
import { LoadingSpinnerComponent } from "../../../../shared/loading-spinner/loading-spinner.component";
import { ProductsService } from '../../../products/services/products.service';
import { ViewportScroller } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import { FormsModule } from '@angular/forms';
import { filterPipe } from '../../../../shared/pipes/filter.pipe';

@Component({
  selector: 'app-home-products',
  imports: [FormsModule,filterPipe, SectionHeaderComponent, CardProductsComponent, LoadingSpinnerComponent, NgxPaginationModule, RouterModule, ],
  templateUrl: './home-products.component.html',
  styleUrl: './home-products.component.css',
})
export class HomeProductsComponent implements OnInit{
  public readonly productsService = inject(ProductsService);
  public readonly viewPortScroller = inject (ViewportScroller);
  public readonly activatedRoute = inject(ActivatedRoute);
  public readonly router = inject(Router);

  page=1
  limit=8
  searchText='';

 constructor(){
    const page = +this.activatedRoute.snapshot.queryParamMap.get('page')!;
    this.page= page? page:1;

  }

      ngOnInit(): void {
        this.getAllProducts();

      
  }

 getAllProducts() {
this.productsService.getAllProducts(this.page, this.limit);
  }

   
      
pageChanged($event:number):void{
  this.page=$event;
  this.getAllProducts();
  this.viewPortScroller.scrollToPosition([0,0], {behavior:'smooth',});
  
  this.router.navigate([],{
    queryParams:{
      page:this.page,
    },
  }); 
}
}

  


  
