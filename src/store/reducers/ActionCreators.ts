import axios from "axios";
// import type { AppDispatch } from "..";
import type { IProduct } from "../../models/IProduct";
// import { productSlice } from "./ProductSlice";
import { createAsyncThunk } from "@reduxjs/toolkit";

// export const fetchProducts = () => async (dispatch: AppDispatch) => {
//     try {
//         dispatch(productSlice.actions.productsFetching())
//         const response = await axios.get<IProduct[]>("https://68a49258c123272fb9b332a9.mockapi.io/products");
//         dispatch(productSlice.actions.productsFetchingSuccess(response.data))
//     } catch (error) {
//         dispatch(productSlice.actions.productsFetchingError(error.message))
//     }
// }

export const fetchProducts = createAsyncThunk(
    'products/fetchAll',
    async (_, thunkAPI) => {
        try {
            const response = await axios.get<IProduct[]>("https://68a49258c123272fb9b332a9.mockapi.io/products");
            return response.data
        } catch (error) {
            return thunkAPI.rejectWithValue("Error data")
        }   
    }
)