import { environment } from "../../../environments/environment";

export const APP_APIS = {
    PRODUCT:{
        allProducts:`${environment.baseUrl}products`
    },
    
    CATEGORIES:{
        allCategories:`${environment.baseUrl}categories`
    },

     BRANDS:{
        allBrands:`${environment.baseUrl}brands`
    },
  AUTH:{
        signup:`${environment.baseUrl}auth/signup`,
        signin:`${environment.baseUrl}auth/signin`,
        forgotPasswords:`${environment.baseUrl}auth/forgotPasswords`,
        verifyResetCode:`${environment.baseUrl}auth/verifyResetCode`,
        resetPassword:`${environment.baseUrl}auth/resetPassword`,
        
    },

      CART:{
        data:`${environment.baseUrl}cart`
    },
    WISHLIST:{
        data:`${environment.baseUrl}wishlist`
    },

    ORDERS:{
        orders:`${environment.baseUrl}orders/user`,
    },
 PAYMENT: {
  online: `${environment.baseUrl}orders/checkout-session`,
  cash: `${environment.baseUrl}orders`
}

};


