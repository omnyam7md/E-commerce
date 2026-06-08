import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { PaymentService } from '../../services/payment.service';

@Component({
  selector: 'app-payment-page',
  imports: [ReactiveFormsModule],
  templateUrl: './payment-page.component.html'
})
export class PaymentPageComponent {

  private fb = inject(FormBuilder);
  private paymentService = inject(PaymentService);
  private activatedRoute = inject(ActivatedRoute);
 

  userInfoForm!: FormGroup;
  selectedMethod: 'cash'|'online'='cash'
  cartId!: string

  constructor(){
    this.inituserInfoForm();
    this.getCartId();
  }
  getCartId(): void {
this.cartId=this.activatedRoute.snapshot.paramMap.get('cartid')as string  }


inituserInfoForm():void{
  this.userInfoForm=this.fb.group({
    details: "details",
    phone: "01010700999",
    city: "Cairo"
  })
}

sendUserInfo():void{
switch(this.selectedMethod){
  case 'cash':{
    this.payCashOrder()
    break;
  }

  case 'online':{
    this.payOnlineOrder()
    break;
  }
}

}
  payOnlineOrder():void {
this.paymentService.onlinePayment(this.userInfoForm.value, this.cartId)  }
  

  payCashOrder():void {
this.paymentService.cashPayment(this.userInfoForm.value, this.cartId)  }









}