import { useMemo } from 'react'
import type { IProduct, Labels } from '../models/IProduct';

export const useSortedProducts = (products: IProduct[], sort: string) => {
    const sortedProducts = useMemo(() => {
        function isLabel(value: string): value is Labels {
            return value === "popular" || value === "good deal";
        }
        const sortByLabel = (array: IProduct[], label: Labels) => {
            return [...array].sort((a, b) => 
                Number(b.labels?.includes(label)) - Number(a.labels?.includes(label))
            );
        }
        if (isLabel(sort)) {
            return sortByLabel(products, sort);
        } else {
            switch (sort) {
                case "expensive":
                    return [...products].sort((a, b) => b.price - a.price);
                case "cheap":
                    return [...products].sort((a, b) => a.price - b.price);
                default:
                    return products;
            }
        }
    }, [sort, products]);
    return sortedProducts;
}

export const useFilteredProducts = (products: IProduct[], category: string) => {
    const filteredProducts = useMemo(() => {
        if (category !== "all") {
            return products.filter(product => product.category === category);
        } else {
            return products;
        }
    }, [category, products])
    return filteredProducts;
}

export const useProductsFilter = (products: IProduct[], sort: string, query: string, category: string) => {
    const sortedProducts = useSortedProducts(products, sort)

    const sortedAndFilteredProducts = useMemo(() => {
        if (category === "all") {
            return sortedProducts;
        }
        return sortedProducts.filter(product => product.category === category);
    }, [category, sortedProducts]);

    const filteredProducts = useMemo(() => {
        return sortedAndFilteredProducts.filter(item => item.title.toLowerCase().includes(query.toLowerCase()))
    }, [query, sortedAndFilteredProducts]);

    return filteredProducts;
}