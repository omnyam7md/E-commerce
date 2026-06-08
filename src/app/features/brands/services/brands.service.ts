import { Injectable, signal } from '@angular/core';
import { BaseHttp } from '../../../core/services/Utilities/base-http.services';
import { allBrands, IAllBrandsResponse } from '../interfaces/IAllBrandsResponse';
import { environment } from '../../../../environments/environment';
import { APP_APIS } from '../../constants/app-apis';
import { IAllProductsResponse } from '../../home/interfaces/IAllProductsResponse';

@Injectable({
  providedIn: 'root',
})
export class BrandsService extends BaseHttp{

 allBrands = signal<allBrands[]>([]);
  loading = signal(true);
  
 
  getAllBrands():void{
          this.http.get<IAllBrandsResponse>
          (APP_APIS.BRANDS.allBrands)
          .subscribe({
        next: (response) => {
          this.allBrands.set(response.data); 
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
        }
      });
}

getProductsByBrand(brandId: string, page = 1, limit = 8) {
  return this.http.get<IAllProductsResponse>(
    `${APP_APIS.PRODUCT.allProducts}?brand=${brandId}&page=${page}&limit=${limit}`
  );
}


}