import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { IProduct } from "../models/IProduct";

export const productAPI = createApi({
    reducerPath: 'productAPI',
    baseQuery: fetchBaseQuery({ baseUrl: "https://68a49258c123272fb9b332a9.mockapi.io" }),
    endpoints: (build) => ({
        fetchAllProducts: build.query<IProduct[], { limit?: number; page?: number }>({
            query: ({limit = 20, page = 1}) => ({
                url: "/products",
                params: { page, limit }
            })
        }),
        fetchById: build.query<IProduct, string | undefined>({
            query: (id) => ({
                url: `/products/${id}`,
            })
        })
    })
})