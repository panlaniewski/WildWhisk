import { type FC } from 'react'
import styles from "./ProductItem.module.scss"
import type { IProduct } from '../../models/IProduct'
import Button from '../UI/Button/Button';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { FavoritesSlice } from '../../store/reducers/FavoritesSlice';
import { CartSlice } from '../../store/reducers/CartSlice';
import { Link } from 'react-router-dom';

interface ProductItem {
    product: IProduct;
}

const ProductItem: FC<ProductItem> = ({product}) => {
    const dispatch = useAppDispatch()
    const { favorites } = useAppSelector(state => state.FavoriteReducer)
    const isFavorite = favorites.find(favorite => favorite.id === product.id)
    const { toggleFavorite } = FavoritesSlice.actions;

    const { cart } = useAppSelector(state => state.CartReducer);
    const { addToCart } = CartSlice.actions;
    const isInCard = cart.find(item => item.id === product.id)

    return (
        <div className={styles.product}>
            <div className={styles.head}>
                <div className={styles.labels}>
                    {product.labels?.map(label => 
                        <div 
                            key={label} 
                            className={`${styles.label} ${styles[label.replace(/\s+/g, "")]}`}
                        >
                            {label}
                        </div>
                    )}
                </div>
                <button 
                    className={`${styles.favorite} ${isFavorite ? styles.favorite_active : ''}`}
                    onClick={() => dispatch(toggleFavorite(product))}
                >
                    <svg width="38" height="34" viewBox="0 0 38 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20.0335 31.6833C19.4668 31.8833 18.5335 31.8833 17.9668 31.6833C13.1335 30.0333 2.3335 23.15 2.3335 11.4833C2.3335 6.33329 6.4835 2.16663 11.6002 2.16663C14.6335 2.16663 17.3168 3.63329 19.0002 5.89996C20.6835 3.63329 23.3835 2.16663 26.4002 2.16663C31.5168 2.16663 35.6668 6.33329 35.6668 11.4833C35.6668 23.15 24.8668 30.0333 20.0335 31.6833Z" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </button>
                <div className={styles.thumbnail}>
                    <Link to={`products/${product.id}`}>
                        <img 
                            src={`/img/${product.img_url}.jpg`} 
                            alt="product image" 
                            className={styles.img}
                        />
                    </Link>
                </div>
            </div>
            <div className={styles.contant}>
                <Link to={`products/${product.id}`}>
                    <h3 className={styles.title}>{product.title}</h3>
                </Link>
                {product.sale
                    ? <div className={`${styles.sale} ${styles.price}`}>
                        Price: ${(product.price - (product.sale / 100) * product.price).toFixed(2)} 
                        <span>{product.price}</span>
                    </div>
                    : <div className={styles.price}>
                        Price: <span>${product.price}</span>
                    </div>
                }
                <Button 
                    className={`${isInCard ? styles.card_active : ''}`}
                    onClick={() => dispatch(addToCart(product))}
                >
                    {isInCard ? "In card" : "Add to card" }
                </Button>
            </div>
        </div>
    )
}

export default ProductItem
