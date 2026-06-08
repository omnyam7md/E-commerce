import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { loggedGuard } from './core/guards/logged-guard';
import { AuthGuestComponent } from './features/auth-guest/auth-guest.component';
import { AuthLayoutComponent } from './features/auth-layout/auth-layout.component';
import { AUTH_ROUTES } from './features/auth/auth.routes';
import { BRANDS_ROUTES } from './features/brands/brands.routes';
import { CART_ROUTES } from './features/cart/cart-routes';
import { CATEGORIES_ROUTES } from './features/categories/categories.routes';
import { HOME_ROUTES } from './features/home/home.route';
import { MainLayoutComponent } from './features/main-layout/main-layout.component';
import { ORDERS_ROUTES } from './features/orders/orders.routes';
import { PAYMENT_ROUTES } from './features/payment/payment.routes';
import { ProductDetailsComponent } from './features/products/pages/product-details/product-details.component';
import { PRODUCTS_ROUTES } from './features/products/products.routes';

export const routes: Routes = [

     {
  path: '',
  redirectTo: 'home',
  pathMatch: 'full'
},

  // AUTH
  {
    path: 'auth',
    canActivate: [loggedGuard],
    component: AuthLayoutComponent,
    children: AUTH_ROUTES,
  },

  // USER
  {
    path: '',
    canActivate: [authGuard],
    component: MainLayoutComponent,
    

    children: [

      
 
      {
        path: 'home',
        children: HOME_ROUTES,
        title: 'Home'
      },

      {
        path: 'products',
        children: PRODUCTS_ROUTES,
        title: 'Products'
      },

      {
        path: 'categories',
        children: CATEGORIES_ROUTES,
        title: 'Categories'
      },

      {
        path: 'brands',
        children: BRANDS_ROUTES,
        title: 'Brands'
      },

      {
        path: 'cart',
        children: CART_ROUTES,
        title: 'Cart'
      },

      {
        path: 'wishlist',
        loadComponent: () =>
          import('./features/wishlist/pages/wishlist/wishlist.component')
            .then(m => m.WishlistComponent)
      },

      {
        path: 'allorders',
        children: ORDERS_ROUTES,
      },

      {
        path: 'details/:id/:slug',
        component: ProductDetailsComponent,
        title: 'Details'
      },

      {
        path: 'details/:id',
        component: ProductDetailsComponent,
        title: 'Details'
      },

      {
        path: 'payment/:cartid',
        children: PAYMENT_ROUTES,
      }

    ]
  },

  // GUEST
  {
    path: 'guest',
    component: AuthGuestComponent
  },

  // NOT FOUND
  {
    path: 'not-found',
    loadComponent: () =>
      import('./features/static-home/not-found/not-found.component')
        .then(m => m.NotFoundComponent),
    title: 'Not found'
  },

  {
    path: '**',
    redirectTo: 'not-found'
  }

];
