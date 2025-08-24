import { type FC } from 'react'
import type { IProduct } from '../../models/IProduct'
import type { IFilter } from '../../App';
import ProductFilter from '../Filter/ProductFilter'
import Select from '../UI/Select/Select'
import styles from "./Page.module.scss"
import ProductItem from '../ProductItem/ProductItem';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';

interface IPage {
    filteredProducts: IProduct[];
    filter: IFilter;
    setFilter: (arg: IFilter) => void;
    isLoading: boolean;
    error: FetchBaseQueryError | SerializedError | undefined;
}

const Page: FC<IPage> = ({filteredProducts, filter, setFilter, isLoading, error}) => {
    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.head}>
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
                <div className={styles.body}>
                    {isLoading && <div className={styles.loading}>Loading...</div>}
                    {error && <div className={styles.error}>Error! Cannot load products</div>}
                    {filteredProducts && filteredProducts.map(product => 
                        <ProductItem key={product.id} product={product} />
                    )}
                </div>
            </div>
        </div>
    )
}

export default Page;
