import { useState } from 'react'
import './App.scss'
import Header from './components/Header/Header'
import { productAPI } from './services/ProductService'
import type { Category, Labels } from './models/IProduct'
import { useProductsFilter } from './hooks/useProductsFilter'
import Footer from './components/Footer/Footer'
import Page from './components/Page/Page'

export interface IFilter {
    sort: string | Labels;
    query: string;
    category: Category;
}

const App = () => {
    const { data: products, isLoading, error } = productAPI.useFetchAllProductsQuery({page: 1, limit: 8});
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
           <Footer />
        </>
    )
}

export default App
