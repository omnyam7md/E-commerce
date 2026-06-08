import { Route, Routes } from "@angular/router";
import { ProductsPageComponent } from "./pages/products-page/products-page.component";
import { ProductDetailsComponent } from "./pages/product-details/product-details.component";

export const PRODUCTS_ROUTES: Routes=[
    {
        path:'',
        component:ProductsPageComponent,
        title: 'Products'
    },

     
]