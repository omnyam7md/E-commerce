import { Component, inject, Input, input, signal } from '@angular/core';
import { allProducts } from '../../home/interfaces/IAllProductsResponse';
import { RouterLink } from '@angular/router';
import { CartService } from '../../cart/services/cart.service';
import { finalize } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { HttpErrorResponse } from '@angular/common/http';
import { WishlistService } from '../../wishlist/services/wishlist.service';


@Component({
  selector: 'app-card-products',
  imports: [RouterLink],
  templateUrl: './card-products.component.html',
  styleUrl: './card-products.component.css',
})
export class CardProductsComponent {
public readonly cartService = inject (CartService);
public readonly toastrService = inject (ToastrService);
public readonly wishlistService = inject (WishlistService);


@Input({required:true}) prod!:allProducts

  isLoading = signal<boolean>(false);


addToCart(productId: string): void {
  this.isLoading.set(true);

  this.cartService.addToCart(productId)
    .pipe(finalize(() => this.isLoading.set(false)))
    .subscribe({
      next: (response) => {
        this.cartService.getCart();
        this.toastrService.success('Product added successfully');
        this.cartService.numOfCartItems.set(response.numOfCartItems);

      //  this.toastrService.success('Product added successfully <i class="fas fa-heart"></i>', 
      //    undefined,{enableHtml:true});
      },
      error: (error: HttpErrorResponse)=>{
        this.toastrService.error('Faild to add product!')
      }

    });


} 
}



