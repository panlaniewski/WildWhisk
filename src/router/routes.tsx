import type { ReactElement } from "react";
import Cart from "../pages/Cart";
import Products from "../pages/Products";
import ProductId from "../pages/ProductId";
import Error from "../pages/Error";

interface IRoutes {
    path: string;
    element: ReactElement;
}

export const routes: IRoutes[] = [
    { path: "/cart", element: <Cart /> },
    { path: "/", element: <Products />, },
    { path: "products/:id", element: <ProductId /> },
    { path: "*", element: <Error /> },
]