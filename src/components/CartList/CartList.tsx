import type { FC } from "react"
import { useAppDispatch, useAppSelector } from "../../hooks/redux"
import styles from "./Cart.module.scss"
import addIcon from "../../assets/icons/add.svg"
import removeIcon from "../../assets/icons/remove.svg"
import deleteIcon from "../../assets/icons/delete.svg"
import cartEmptyImg from "../../../public/img/empty_cart.png"
import Button from "../UI/Button/Button"
import { CartSlice } from "../../store/reducers/CartSlice"

const CartList: FC = () => {
    const dispatch = useAppDispatch();
    const { cart } = useAppSelector(state => state.CartReducer);
    const { addAmount, removeAmount, removeFromCart, clearCart } = CartSlice.actions;

    const total_amount = cart.reduce((accumulator, currentValue) => 
        currentValue.amount ? accumulator + currentValue.amount : 0, 
    0);
    const order_price = cart.reduce((accumulator, currentValue) => 
        currentValue.price ? accumulator + currentValue.price : 0, 
    0);
    const total_price = Number((order_price * total_amount).toFixed(2));
    const discount = Number(cart.reduce((accumulator, currentValue) => 
        currentValue.sale && currentValue.price 
            ? accumulator + (currentValue.sale / 100 * currentValue.price) 
            : 0, 
    0).toFixed(2)) * total_amount;
    return (
        <>
            {cart && cart.length > 0 
                ? <div className={styles.wrapper}>
                    <h1 className={styles.title}>Your card</h1>
                    <div className={styles.content}>
                        <div className={styles.list}>
                            {cart.map(item => 
                                <div key={Number(item.id)} className={styles.item}>
                                    <div className={styles.item_img}>
                                        <img src={`/img/${item.img_url}.jpg`} alt="Product image" />
                                    </div>
                                    <h2 className={styles.item_title}>{item.title}</h2>
                                    <div className={styles.item_btns}>
                                        <button 
                                            className={styles.item_button}
                                            onClick={() => dispatch(addAmount(item))}
                                        >
                                            <img src={addIcon} alt="" />
                                        </button>
                                        <span>{item.amount}</span>
                                        <button 
                                            className={styles.item_button}
                                            onClick={() => dispatch(removeAmount(item))}
                                        >
                                            <img src={removeIcon} alt="" />
                                        </button>
                                    </div>
                                    <div className={styles.item_price}>${item.price}</div>
                                    <button 
                                        className={styles.item_button}
                                        onClick={() => dispatch(removeFromCart(item))}
                                    >
                                        <img src={deleteIcon} alt="" />
                                    </button>
                                </div>
                            )}
                        </div>
                        <div className={styles.order}>
                            <h2 className={styles.order_title}>
                                    {total_amount} {cart.length > 1 ? " products" : " product" }
                            </h2>
                            <div className={styles.order_price}>Price <span>${total_price}</span></div>
                            <div className={styles.order_price}>Delivery <span>free</span></div>
                            <div className={styles.order_price}>Discount <span>${discount}</span></div>
                            <h2 className={styles.order_title}>
                                Total price: <span>${(total_price - discount).toFixed(2)}</span>
                            </h2>
                            <Button>Make order</Button>
                        </div>
                    </div>
                    <button 
                        className={styles.clear}
                        onClick={() => dispatch(clearCart())}
                    >
                        Clear cart
                    </button>
                </div>
                : <div className={styles.empty}>
                    <img src={cartEmptyImg} alt="Empty cart" />
                    <h1>Your cart is empty</h1>
                    <h2>Add the item to your cart and come back soon :)</h2>
                </div>
            }
        </>
    )
}

export default CartList
