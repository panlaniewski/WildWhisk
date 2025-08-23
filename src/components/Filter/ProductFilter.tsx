import { type FC } from 'react'
import styles from "./ProductsFilter.module.scss"
import type { Category } from '../../models/IProduct';
import type { IFilter } from '../../App';

interface IProductFilter {
    filter: IFilter;
    setFilter: (arg: IFilter) => void;
}
const categories: Category[] = [ "all", "cats", "dogs", "birds", "fish" ];

const ProductFilter: FC<IProductFilter> = ({ filter, setFilter }) => {
    return (
        <div className={styles.category}>
            {categories.map(category =>
                <button 
                    key={category}
                    className={`${styles.btn} ? ${filter.category === category ? styles.active : ""}`}
                    onClick={() => setFilter({...filter, category: category})}
                >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
            )}
        </div>
    )
}

export default ProductFilter
