
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import productReducer from './productSlice';
import wishlistReducer from './wishlistSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        products: productReducer,
        wishlist: wishlistReducer,
    },
});
