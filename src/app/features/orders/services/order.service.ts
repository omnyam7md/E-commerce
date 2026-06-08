import { inject, Injectable, PLATFORM_ID } from "@angular/core";
import { BaseHttp } from "../../../core/services/Utilities/base-http.services";
import { isPlatformBrowser } from "@angular/common";
import { STORED_KEYS } from "../../constants/storedkeys";
import { APP_APIS } from "../../constants/app-apis";
import { IAllOrdersResponse } from "../interfaces/IAllOrdersResponse";

@Injectable({
    providedIn: 'root'
})
export class orderService extends BaseHttp{
private readonly platFormId = inject (PLATFORM_ID)



userOrders!: IAllOrdersResponse[]

    getUserOrders(){
        if(isPlatformBrowser(this.platFormId)){
            const userId = localStorage.getItem(STORED_KEYS.USER_ID)
            this.http.get<IAllOrdersResponse[]>(`${APP_APIS.ORDERS.orders}/${userId}`).subscribe({
                next: response=>{
                    this.userOrders=response.reverse();
                                }
            })

        }
    }
}