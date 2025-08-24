import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IProduct } from "../../models/IProduct"

interface FavoritesState {
    favorites: IProduct[];
}

const initialState: FavoritesState = {
    favorites: [],
}

export const FavoritesSlice = createSlice({
    name: 'favorites',
    initialState,
    reducers: {
        toggleFavorite: (state, action: PayloadAction<IProduct>) => {
            const product = action.payload;
            if (state.favorites.find(favorite => favorite.id === product.id)) {
                state.favorites = state.favorites.filter(favorite => favorite.id !== product.id);
            } else {
                state.favorites.push(product);
            }
        },
        removeFavorite: (state, action: PayloadAction<IProduct>) => {
            const product = action.payload;
            if (state.favorites.find(favorite => favorite.id === product.id)) {
                state.favorites = state.favorites.filter(favorite => favorite.id !== product.id);
            } 
        },
    }
})

export default FavoritesSlice.reducer;