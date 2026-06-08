import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { STORED_KEYS } from '../../features/constants/storedkeys';
import { isPlatformBrowser } from '@angular/common';
import { AuthService } from '../../features/auth/services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject (Router);
  const platform = inject (PLATFORM_ID);
  const authService = inject(AuthService);
 
  if(isPlatformBrowser(platform)){
  const token = authService.token();
  if(token && authService.decodeToken(token)){  
    return true;
  }
  }
     router.navigateByUrl('/auth/login');
     return false;
  
};

