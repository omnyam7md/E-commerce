import { Injectable, signal } from '@angular/core';
import { allProducts, IAllProductsResponse } from '../../home/interfaces/IAllProductsResponse';
import { BaseHttp } from '../../../core/services/Utilities/base-http.services';
import { APP_APIS } from '../../constants/app-apis';
import { AllDetails, IDetailsProductResponse } from '../interfaces/IDetailsProductResponse';




@Injectable({
  providedIn: 'root',
})
export class ProductsService extends BaseHttp {
  

 // signals
  allproducts = signal<allProducts[]>([]);
  loading = signal<boolean>(true);
  totalProducts=signal(0);
productDetails = signal<AllDetails | null>(null);
 
  getAllProducts(page=1, limit=8):void{
          this.http.get<IAllProductsResponse>
          (APP_APIS.PRODUCT.allProducts +`?page=${page}&limit= ${limit}`)
          .subscribe({
        next: (response) => {
          this.allproducts.set(response.data); 
          this.loading.set(false);
          this.totalProducts.set(response.results);
        },
        error: () => {
          this.loading.set(false);
        }
      });
}

getProductById(productId: string):void{
    this.loading.set(true);
   this.http.get<IDetailsProductResponse>(APP_APIS.PRODUCT.allProducts + `/${productId}`).subscribe({
    next: (response)=>{
  this.productDetails.set(response.data);
          this.loading.set(false);

 },
      error: () => {
        this.loading.set(false);
      }
    });


  }

  getProductsByCategory(categoryId: string, page = 1, limit = 8) {
  return this.http.get<IAllProductsResponse>(
    `${APP_APIS.PRODUCT.allProducts}?category=${categoryId}&page=${page}&limit=${limit}`
  );
}



}

