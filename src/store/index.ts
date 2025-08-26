import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { productAPI } from "../services/ProductService";
import FavoriteReducer from "./reducers/FavoritesSlice";
import CartReducer from "./reducers/CartSlice"

const rootReducer = combineReducers({
    FavoriteReducer,
    CartReducer,
    [productAPI.reducerPath]: productAPI.reducer,
})

export const setupStore = () => {
    return configureStore({
        reducer: rootReducer,
        middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(productAPI.middleware)
    })
}

export type RootState = ReturnType<typeof rootReducer>
export type AppStore = ReturnType<typeof setupStore>
export type AppDispatch = AppStore['dispatch']