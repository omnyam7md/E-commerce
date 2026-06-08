import { inject, Injectable, signal } from '@angular/core';
import { BaseHttp } from '../../../core/services/Utilities/base-http.services';
import { APP_APIS } from '../../constants/app-apis';
import { IAuthResponse } from '../interfaces/IAuthResponse';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { STORED_KEYS } from '../../constants/storedkeys';

@Injectable({
  providedIn: 'root',
})
export class AuthService extends BaseHttp {

  private readonly router = inject(Router);

  token = signal<string | null>(
    localStorage.getItem(STORED_KEYS.USER_TOKEN)
  );

  signup(userData: {}) {
    return this.http.post(APP_APIS.AUTH.signup, userData);
  }

  signin(userData: {}) {
    return this.http.post<IAuthResponse>(APP_APIS.AUTH.signin, userData);
  }

  //save token and update signal
  setToken(token: string) {
    localStorage.setItem(STORED_KEYS.USER_TOKEN, token);
    this.token.set(token);
  }

  // logout 
  logout() {
    localStorage.removeItem(STORED_KEYS.USER_TOKEN);
    localStorage.removeItem(STORED_KEYS.USER_ID);
    this.token.set(null); 
    this.router.navigateByUrl('/auth/login');
  }

forgotPassword(data: { email: string }) {
  return this.http.post(APP_APIS.AUTH.forgotPasswords, data);
}

verifyResetCode(data: { resetCode: string }) {
  return this.http.post(APP_APIS.AUTH.verifyResetCode, data);
}

resetPassword(data: { email: string; newPassword: string }) {
  return this.http.put(APP_APIS.AUTH.resetPassword, data);
}


  decodeToken(token: string): boolean {
    try {
      const userId = (jwtDecode(token) as { id: string })?.id;
      localStorage.setItem(STORED_KEYS.USER_ID, userId);
      return true;
    } catch {
      this.logout();
      return false;
    }
  }
}
