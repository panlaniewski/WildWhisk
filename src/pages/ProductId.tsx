import { type FC } from 'react'
import { useParams } from 'react-router-dom';
import { productAPI } from '../services/ProductService';
import styles from "./ProductId.module.scss"
import Button from '../components/UI/Button/Button';
import { useAppDispatch } from '../hooks/redux';
import { CartSlice } from '../store/reducers/CartSlice';

const ProductId: FC = () => {
    const params = useParams();
    const { data: product, isLoading, error } = productAPI.useFetchByIdQuery(params.id);

    const dispatch = useAppDispatch();
    const { addToCart } = CartSlice.actions;

    return (
        <>
            {isLoading && <div className={styles.loading}>Loading...</div>}
            {error && <div className={styles.error}>Error! Cannot load products</div>}
            {product &&
                <div className={styles.wrapper}>
                    <h3 className={styles.subtitle}>About prodict:</h3>
                    <h2 className={styles.title}>{product.title}</h2>
                    <div className={styles.content}>
                        <div className={styles.img}>
                            <img src={`/img/${product.img_url}.jpg`} alt="Product img" />
                        </div>
                        <div className={styles.info}>
                            <div className={styles.id}>Id: {Date.now()}</div>
                            <div className={styles.weight}>Weight: {product.weight}</div>
                            <div className={styles.desc}>
                                Description:
                                <p>{product.description}</p>
                            </div>
                            <div className={styles.price}>
                                Price: 
                                <br />
                                <span>${product.price}</span>
                            </div>
                            <Button onClick={() => dispatch(addToCart(product))}>Add to cart</Button>
                        </div>
                    </div>
                </div>
            }
        </>
    )
}

export default ProductId
