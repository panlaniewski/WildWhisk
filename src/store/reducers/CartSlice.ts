import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IProduct } from "../../models/IProduct";

interface ICart {
    cart: IProduct[];
}

const initialState: ICart = {
    cart: [],
}

export const CartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<IProduct>) => {
            state.cart.push(action.payload);
        },
        addAmount: (state, action: PayloadAction<IProduct>) => {
            const item = state.cart.find(item => item.id === action.payload.id);
            if (item?.amount) {
                item.amount += 1;
            } 
        },
        removeAmount: (state, action: PayloadAction<IProduct>) => {
            const item = state.cart.find(item => item.id === action.payload.id);
            if (item?.amount && item.amount > 1) {
                item.amount -= 1;
            } 
        },
        removeFromCart: (state, action: PayloadAction<IProduct>) => {
            state.cart = state.cart.filter(item => item.id !== action.payload.id);
        },
        clearCart: (state) => {
            state.cart = [];
        },
    }
});

export default CartSlice.reducer;