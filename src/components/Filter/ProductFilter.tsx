import { type FC } from 'react'
import styles from "./ProductsFilter.module.scss"
import type { Category } from '../../models/IProduct';

interface IProductFilter {
    filter?: string;
    setFilter: (arg: string) => void;
}
const categories: Category[] = [ "all", "cats", "dogs", "birds", "fish" ];

const ProductFilter: FC<IProductFilter> = ({ filter, setFilter }) => {
    return (
        <div className={styles.category}>
            {categories.map(category =>
                <button 
                    key={category}
                    className={`${styles.btn} ? ${filter === category ? styles.active : ""}`}
                    onClick={() => setFilter(category)}
                >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
            )}
        </div>
    )
}

export default ProductFilter
