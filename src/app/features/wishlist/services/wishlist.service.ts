import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../auth/services/auth.service';
import { APP_APIS } from '../../constants/app-apis';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  private http = inject(HttpClient);
  private authService = inject(AuthService);

  wishlist = signal<any[]>([]);

  totalItems = computed(() => this.wishlist().length);

  // headers
  private getHeaders() {
    return {
      headers: {
        token: this.authService.token() || ''
      }
    };
  }

  // check (ONLY ONE)
 isInWishlist(productId: string): boolean {
  if (!productId) return false;

  return this.wishlist().some(item => item._id === productId);
}


  // ➕ add
  addToWishlist(productId: string) {
  return this.http.post<any>(
    APP_APIS.WISHLIST.data,
    { productId },
    this.getHeaders()
  ).subscribe({
    next: (res) => {
      this.wishlist.set(res.data || res.wishlist || []);
    }
  });
}


  //  remove
removeFromWishlist(productId: string) {
  return this.http.delete<any>(
    `${APP_APIS.WISHLIST.data}/${productId}`,
    this.getHeaders()
  ).subscribe({
    next: () => {
      this.wishlist.set(
        this.wishlist().filter(item => item._id !== productId)
      );
    }
  });
}


  //  toggle
  toggleWishlist(productId: string) {
    if (!productId) return;

    const exists = this.isInWishlist(productId);

    if (exists) {
      this.removeFromWishlist(productId);
    } else {
      this.addToWishlist(productId);
    }
  }

  //  get all
  getWishlist() {
    return this.http.get<any>(
      APP_APIS.WISHLIST.data,
      this.getHeaders()
    ).subscribe({
      next: (res) => {
        this.wishlist.set(res.data);
        console.log('wishlist data:', res.data);
      }
    });
  }
}
