import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { LoadingSpinnerComponent } from "../../../../shared/loading-spinner/loading-spinner.component";
import { ViewportScroller } from '@angular/common';
import { CartService } from '../../../cart/services/cart.service';
import { WishlistService } from '../../../wishlist/services/wishlist.service';

@Component({
  selector: 'app-product-details',
  imports: [LoadingSpinnerComponent],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent implements OnInit {

  private readonly activatedRoute = inject(ActivatedRoute);
  public readonly productsService = inject(ProductsService);
  public readonly viewportScroller = inject(ViewportScroller);
  public readonly cartService = inject(CartService);
  public readonly wishlistService = inject(WishlistService);

  productId!: string;
  isLoading = signal<boolean>(false);

  constructor() {
    this.productId = this.activatedRoute.snapshot.paramMap.get('id')!;
  }

  ngOnInit(): void {
    this.getProductById();

    //important: load wishlist state
    this.wishlistService.getWishlist();
  }

  //get product details
  getProductById(): void {
    this.productsService.getProductById(this.productId);

    this.viewportScroller.scrollToPosition([0, 0], {
      behavior: 'smooth',
    });
  }

  //add to cart
  addToCart(): void {
    this.isLoading.set(true);

    this.cartService.addToCart(this.productId).subscribe({
      next: () => {
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }

  //wishlist toggle handler
  handleWishlist(product: any): void {
    if (!product?._id) return;
    this.wishlistService.toggleWishlist(product._id);
  }

  //check if product is in wishlist
  isInWishlist(id: string | undefined): boolean {
    if (!id) return false;
    return this.wishlistService.isInWishlist(id);
  }
}
