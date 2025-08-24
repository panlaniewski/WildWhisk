import { type FC } from 'react'
import type { IProduct } from '../../models/IProduct'
import styles from "./Favorites.module.scss"
import { FavoritesSlice } from '../../store/reducers/FavoritesSlice'
import { useAppDispatch } from '../../hooks/redux'

interface IFavorites {
    favorites: IProduct[]
}

const FavoritesList: FC<IFavorites> = ({favorites}) => {
    const dispatch = useAppDispatch();
    const { removeFavorite } = FavoritesSlice.actions
    return (
        <div className={styles.wrapper}>
            {favorites.map(product => 
                <div className={styles.contant}>
                    <div className={styles.img}>
                        <img src={`/img/${product.img_url}.jpg`} alt="favorite image" className="" />
                    </div>
                    <div className={styles.info}>
                        <h3 className={styles.title}>{product.title}</h3>
                        <div className={styles.price}>Price: ${product.price}</div>
                    </div>
                    <button 
                        className={styles.remove} 
                        onClick={() => dispatch(removeFavorite(product))}
                    >
                        Remove
                    </button>
                </div>
            )}
        </div>
    )
}

export default FavoritesList
