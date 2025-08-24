import axios from "axios";
import type { IProduct } from "../../models/IProduct";
import { createAsyncThunk } from "@reduxjs/toolkit";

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