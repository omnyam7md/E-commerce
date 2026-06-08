import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from '../auth/services/auth.service';
import { CartService } from '../cart/services/cart.service';
import { WishlistService } from '../wishlist/services/wishlist.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
toggleMenu() {
this.menuOpen= !this.menuOpen;
}
menuOpen=false;


  private authService = inject(AuthService);
  private readonly router = inject(Router);
  public cartService = inject(CartService);

constructor(
  public wishlistService: WishlistService
) {}



  //read token
  token = this.authService.token;

ngOnInit() {
  console.log('navbar loaded');
}

// ngOnInit() {
//   this.cartService.getCart();
// }


  logout(): void {
    this.authService.logout();
  }
}
