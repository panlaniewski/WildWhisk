import { useState, type ChangeEvent, type FC } from 'react'
import Input from '../UI/Input/Input'
import styles from "./Header.module.scss"
import Logo from "../../assets/icons/Logo.svg"
import SearchIcon from "../../assets/icons/search.svg"
import FavoriteIcon from "../../assets/icons/favorite.svg"
import CartIcon from "../../assets/icons/card.svg"
import type { IFilter } from '../../pages/Products';
import { useAppSelector } from '../../hooks/redux'
import Modal from '../UI/Modal/Modal'
import FavoritesList from '../FavoritesList/FavoritesList'
import { Link } from 'react-router-dom'

interface IHeader {
    filter?: IFilter;
    setFilter?: (arg: IFilter) => void;
}

const Header: FC<IHeader> = ({filter, setFilter}) => {
    const { favorites } = useAppSelector(state => state.FavoriteReducer);
    const { cart } = useAppSelector(state => state.CartReducer);
    const [isFavoritesVisible, setFavoritesVisible] = useState<boolean>(false);

    const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
        if (filter && setFilter) {
            setFilter({...filter, query: e.target.value});
        } 
    }
    return (
        <header className={styles.header}>
            <div className={styles.wrapper}>
                <div>
                    <Link to="/" className={styles.link}>
                        <span>WildWhisk</span>
                        <img src={Logo} alt="Logo WildWhisk" />
                    </Link>
                </div>
                <div className={styles.input}>
                    <Input
                        value={filter?.query || ""}
                        onChange={handleSearch} 
                        type="text" 
                        placeholder='Search...' 
                    />
                    <img src={SearchIcon} alt="Search icon" />
                </div>
                <button className={styles.btn} onClick={() => setFavoritesVisible(true)}>
                    <span className={styles.counter}>{favorites.length}</span>
                    <img src={FavoriteIcon} alt="Favorite icon" />
                </button>
                <div className={styles.card}>
                    <Link to="/cart" className={styles.card_link}>
                        <span className={styles.counter}>{cart.length}</span>
                        <img src={CartIcon} alt="Card icon" />
                        <span>Cart</span>
                    </Link>
                </div>
            </div>
            <a href="" className=""></a>
            <Modal isVisible={isFavoritesVisible} setVisible={setFavoritesVisible}>
                {favorites.length 
                    ? (<FavoritesList favorites={favorites}/>)
                    : <div className={styles.favorites_empty}>No favorite products.</div>
                }
            </Modal>
        </header>
    )
}

export default Header;
