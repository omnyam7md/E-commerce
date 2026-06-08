import { Injectable, computed, inject, signal } from '@angular/core';
import { BaseHttp } from '../../../core/services/Utilities/base-http.services';
import { APP_APIS } from '../../constants/app-apis';
import { AuthService } from '../../auth/services/auth.service';
import { cartDetails, ICartResponse } from '../interfaces/ICartResponse';
import { STORED_KEYS } from '../../constants/storedkeys';
import { flush } from '@angular/core/testing';
import { Token } from '@angular/compiler';

@Injectable({
  providedIn: 'root',
})
export class CartService extends BaseHttp {

private readonly authService = inject(AuthService);

userCart = signal<cartDetails | null>(null);

numOfCartItems=signal<number>(0);
  
addToCart(productId: string) {
  const token = this.authService.token();

  if (!token) {
    throw new Error('No token found');
  }

  return this.http.post<ICartResponse>(
    APP_APIS.CART.data,
    { productId },
    {
      headers: { token }
    }
  );
}

getCart(): void {
  const token = this.authService.token();

  if (!token) {
    return;
  }

  this.http.get<ICartResponse>(APP_APIS.CART.data, {
    headers: { token }
  }).subscribe({
    next: (res) => {
      this.userCart.set(res.data);
    },
    error: (err) => {
      console.error('Error fetching cart', err);
    }
  });
}


updateCart(count: number, productId:string){
  this.http.put<ICartResponse>(`${APP_APIS.CART.data}/${productId}`,{count:count},
    {
      headers:{
        Token:localStorage.getItem(STORED_KEYS.USER_TOKEN)!
      }
    }).subscribe({
     next:response=>{
      this.userCart.set(response.data),
      this.numOfCartItems.set(count)
    }
    })
}

totalItems = computed(() =>
  this.userCart()?.products?.reduce(
    (sum, item) => sum + item.count,
    0
  ) ?? 0
);


public updateCartState(cart: cartDetails) {

  this.userCart.set(cart);

  const totalItems = cart.products.reduce(
    (sum: number, item: any) => sum + item.count,
    0
  );

  this.numOfCartItems.set(totalItems);
}




deleteCart(productId: string) {

  this.http.delete<ICartResponse>(
    `${APP_APIS.CART.data}/${productId}`,
    {
      headers: {
        Token: localStorage.getItem(STORED_KEYS.USER_TOKEN)!
      }
    }
  ).subscribe({

    next: (response) => {

      this.userCart.set(response.data);

      this.numOfCartItems.set(response.numOfCartItems);

    }

  });

}



clearCart(){
  this.http.delete(APP_APIS.CART.data,{
    headers:{
        Token:localStorage.getItem(STORED_KEYS.USER_TOKEN)!
    }
  }).subscribe({
    next:response=>{
      this.userCart.set(null)
    }
  })
}
}