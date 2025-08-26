import { useState, type FC } from 'react'
import '../App.scss'
import Header from '../components/Header/Header'
import { productAPI } from '../services/ProductService'
import type { Category, Labels } from '../models/IProduct'
import { useProductsFilter } from '../hooks/useProductsFilter'
import Page from '../components/Page/Page'
import Pagination from '../components/Pagination/Pagination'

export interface IFilter {
    sort: string | Labels;
    query: string;
    category: Category;
}

const Products: FC = () => {
    const [page, setPage] = useState<number>(1);
    const { data: products, isLoading, error } = productAPI.useFetchAllProductsQuery({page: page, limit: 8});
    const [filter, setFilter] = useState<IFilter>({ sort: 'popular', query: '', category: 'all' });
    const filteredProducts = useProductsFilter(products ? products : [], filter.sort, filter.query, filter.category);

    return (
        <>
           <Header filter={filter} setFilter={setFilter} />
           <Page 
                filteredProducts={filteredProducts} 
                filter={filter}
                setFilter={setFilter}
                isLoading={isLoading}
                error={error}
            />
            <div className=""></div>
            <Pagination page={page} setPage={setPage} products={filteredProducts} />
        </>
    )
}

export default Products;

