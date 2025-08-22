import { useMemo, useState } from 'react'
import './App.scss'
import Header from './components/Header/Header'
import { productAPI } from './services/ProductService'
import ProductFilter from './components/Filter/ProductFilter'
import Select from './components/UI/Select/Select'
import type { IProduct, Labels } from './models/IProduct'

const App = () => {
    const { data: products, isLoading, error } = productAPI.useFetchAllProductsQuery({page: 1, limit: 8});
    const [filter, setFilter] = useState<string>('all');
    const [selectedSort, setSelectedSort] = useState<string | Labels>('popular');

    const filteredProducts = useMemo(() => {
        if (!products) return [];
        let filtered = [...products];

        if (filter !== "all") {
            filtered = filtered.filter(product => product.category === filter);
        }
        // type guard
        function isLabel(value: string): value is Labels {
            return value === "popular" || value === "good deal";
        }
        const sortByLabel = (array: IProduct[], label: Labels) => {
            return array.sort((a, b) => 
                Number(b.labels?.includes(label)) - Number(a.labels?.includes(label))
            );
        }

        if (isLabel(selectedSort)) {
            sortByLabel(filtered, selectedSort);
        } else {
            switch (selectedSort) {
                case "expensive":
                    filtered.sort((a, b) => b.price - a.price);
                    break;
                case "cheap":
                    filtered.sort((a, b) => a.price - b.price);
                    break;
                default:
                    break;
            }
        }
        return filtered;
    }, [products, filter, selectedSort])

    const sortProducts = (sort: string) => {
        setSelectedSort(sort)
    }
    return (
        <>
           <Header />
           <div className="page">
                <div className="page__container">
                    <div className="page__head head">
                        <ProductFilter filter={filter} setFilter={setFilter} />
                        <Select
                            value={selectedSort}
                            onChange={sortProducts}
                            options={[
                                { value: 'popular', name: 'popular' },
                                { value: 'good deal', name: 'good deal' },
                                { value: 'expensive', name: 'first expensive' },
                                { value: 'cheap', name: 'first cheap' },
                            ]}  
                        />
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
