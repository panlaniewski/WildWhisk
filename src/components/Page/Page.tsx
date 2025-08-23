import { type FC } from 'react'
import type { IProduct } from '../../models/IProduct'
import type { IFilter } from '../../App';
import ProductFilter from '../Filter/ProductFilter'
import Select from '../UI/Select/Select'

interface IPage {
    filteredProducts: IProduct[];
    filter: IFilter;
    setFilter: (arg: IFilter) => void;
}

const Page: FC<IPage> = ({filteredProducts, filter, setFilter}) => {
    return (
        <div className="page">
            <div className="page__container">
                <div className="page__head head">
                    <ProductFilter filter={filter} setFilter={setFilter} />
                    <Select
                        filter={filter}
                        setFilter={setFilter}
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
    )
}

export default Page
