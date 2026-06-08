import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { IAllCategoriesResponse, ICategory } from '../interfaces/IAllCategoriesResponse';
import { BaseHttp } from '../../../core/services/Utilities/base-http.services';
import { environment } from '../../../../environments/environment';
import { APP_APIS } from '../../constants/app-apis';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService extends BaseHttp {

  allCategories= signal<ICategory[]>([]);
  loading = signal(true);

  getAllCategories(){
   return this.http.get<IAllCategoriesResponse>
          (APP_APIS.CATEGORIES.allCategories)
          .subscribe({
        next: (response) => {
          this.allCategories.set(response.data); 
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
        }
      });  }
  
}
