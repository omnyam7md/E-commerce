import { Routes } from "@angular/router";
import { HomePageComponent } from "./pages/home-page/home-page.component";

export const HOME_ROUTES: Routes=[
    {
      path: '',
    loadComponent: () =>
      import('./pages/home-page/home-page.component')
        .then(m => m.HomePageComponent),
        title: 'Home'

    },

];