import { Component, computed, inject } from '@angular/core';
import { AuthService } from '../auth/services/auth.service';
import { CategoriesPageComponent } from "../categories/pages/categories-page/categories-page.component";
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth-guest',
  imports: [CategoriesPageComponent],
  templateUrl: './auth-guest.component.html',
  styleUrl: './auth-guest.component.css',
})
export class AuthGuestComponent {
  private router = inject (Router);
goToLogin() {
this.router.navigateByUrl('/auth/register')}

  private readonly authService = inject(AuthService);

  isGuest = computed(() => !this.authService.token());

  
}
