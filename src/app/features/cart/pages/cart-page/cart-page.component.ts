import { Component, inject, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { LoadingSpinnerComponent } from "../../../../shared/loading-spinner/loading-spinner.component";
import { RouterLink } from "@angular/router";
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cart-page',
  imports: [LoadingSpinnerComponent, RouterLink, CurrencyPipe],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.css',
})
export class CartPageComponent implements OnInit{
  public readonly cartService = inject (CartService)


  ngOnInit(): void {
    this.getCart()
  }
  getCart() {
this.cartService.getCart();
  }
 
 updateCart(count:number, productId:string){
  this.cartService.updateCart(count, productId)
}

deleteProduct(productId:string):void{
  this.cartService.deleteCart(productId)
}

clearCart():void{
  this.cartService.clearCart();
}

get totalItems() {
  return this.cartService.userCart()?.products?.reduce(
    (sum: number, item: any) => sum + item.count,
    0
  ) ?? 0;
}
}
