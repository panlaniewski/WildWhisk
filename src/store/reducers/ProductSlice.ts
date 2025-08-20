import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IProduct } from "../../models/IProduct";
import { fetchProducts } from "./ActionCreators";

interface ProductState {
    products: IProduct[];
    isLoading: boolean;
    error: string;
}

const initialState: ProductState = {
    products: [],
    isLoading: false,
    error: '',
}

export const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.fulfilled.type, (state, action: PayloadAction<IProduct[]>) => {
                state.isLoading = false;
                state.products = action.payload;
                state.error = ''
            })
            .addCase(fetchProducts.pending.type, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchProducts.rejected.type, (state, action: PayloadAction<string>) => {
                state.isLoading = false;
            state.error = action.payload;
            })
    }
})

export default productSlice.reducer;