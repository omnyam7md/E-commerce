import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Router } from '@angular/router';
import { APP_APIS } from '../../constants/app-apis';
import { AuthService } from '../../auth/services/auth.service';
import { BaseHttp } from '../../../core/services/Utilities/base-http.services';
import { environment } from '../../../../environments/environment';
import { CartService } from '../../cart/services/cart.service';

export interface Session{
  url: string;
  success_url:string;
  cancel_url: string;

}

export interface IOnlinePaymentResponse{

  status: string;
  session: Session;
}


@Injectable({ providedIn: 'root' })
export class PaymentService extends BaseHttp {

  private readonly route = inject (Router)
  private readonly cartService = inject(CartService)
  private readonly authService = inject(AuthService)

  cashPayment(userDetails:{}, cartId:string){

    this.http.post<IOnlinePaymentResponse>(`${APP_APIS.PAYMENT.cash}/${cartId}`,
      {shippingAddress: userDetails}, {

       headers: {
        token: this.authService.token() || ''
      }
    
    })
    .subscribe({
      next: response=>
      {
        this.route.navigateByUrl('/allorders')

      }
    });
  }

  onlinePayment(userDetails:{}, cartId:string){

    const param = new HttpParams(). append('url', environment.appUrl)
    
    this.http.post<IOnlinePaymentResponse>(`${APP_APIS.PAYMENT.online}/${cartId}`,
      {shippingAddress: userDetails}, {
      params:param,

       headers: {
        token: this.authService.token() || ''
      }
    
    })
    .subscribe({
      next: response=>
      {
        window.location.assign(response.session.url)

      }
    });
  }
}
