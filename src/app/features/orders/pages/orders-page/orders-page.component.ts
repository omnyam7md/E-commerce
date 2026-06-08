import { Component, inject, OnInit } from '@angular/core';
import { orderService } from '../../services/order.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-orders-page',
  imports: [CommonModule],
  templateUrl: './orders-page.component.html',
  styleUrl: './orders-page.component.css',
})
export class OrdersPageComponent implements OnInit{
  public readonly orderService= inject(orderService)
  ngOnInit(): void {
this.getUserOrders()  
}


  getUserOrders() {
this.orderService.getUserOrders() 
 }

}
