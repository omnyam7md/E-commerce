import { Route, Routes } from "@angular/router";
import { LoginPageComponent } from "./pages/login-page/login-page.component";
import { RegisterPageComponent } from "./pages/register-page/register-page.component";
import { ForgetPassPageComponent } from "./pages/forget-pass-page/forget-pass-page.component";
import { AuthGuestComponent } from "../auth-guest/auth-guest.component";

export const AUTH_ROUTES: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginPageComponent
  },

  {
    path: 'register',
    component: RegisterPageComponent
  },

  {
    path: 'forget-password',
    component: ForgetPassPageComponent
  }

];
