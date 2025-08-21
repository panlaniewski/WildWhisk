import React, { useState } from 'react'
import './App.scss'
import Header from './components/Header/Header'
import { productAPI } from './services/ProductService'
import ProductFilter from './components/Filter/ProductFilter'

const App = () => {
    const { data: products, isLoading, error } = productAPI.useFetchAllProductsQuery({page: 1, limit: 8});
    const [filter, setFilter] = useState<string>('all');

    const filterProducts = (filter: string) => {
        if (!products) return [];
        if (filter === "all") return products;
        return products.filter(products => products.category === filter);
    }
    const filteredProducts = filterProducts(filter);

    return (
        <>
           <Header />
           <div className="page">
                <div className="page__container">
                    <div className="page__head head">
                        <ProductFilter filter={filter} setFilter={setFilter} />
                        <div className="head__sort sort">
                            <select name="" id="" className="sort__select">
                                <option value="popular" className="">popular</option>
                                <option value="best deal" className="">best deal</option>
                                <option value="expensive" className="">first expensive</option>
                                <option value="cheap" className="">first cheap</option>
                            </select>
                        </div>
                    </div>
                    <div className="page__body">
                        {filteredProducts && filteredProducts.map(product => 
                            <div className="">{product.id + 1}. {product.title}</div>
                        )}
                    </div>
                </div>
           </div>
        </>
    )
}

export default App
