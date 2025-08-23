import { configureStore } from "@reduxjs/toolkit";
import productReducer from '../features/ShopCart/productItem';
import cartReducer from '../features/ShopCart/cartItem';

export const store = configureStore({
    reducer: {
        products: productReducer,
        cart: cartReducer
    }
})
