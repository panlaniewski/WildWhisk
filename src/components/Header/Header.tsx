import { useState, type FC } from 'react'
import Input from '../UI/Input/Input'
import Button from '../UI/Button/Button'
import styles from "./Header.module.scss"
import Logo from "../../assets/icons/Logo.svg"
import SearchIcon from "../../assets/icons/search.svg"
import FavoriteIcon from "../../assets/icons/favorite.svg"
import CardIcon from "../../assets/icons/card.svg"
import type { IFilter } from '../../App'
import { useAppSelector } from '../../hooks/redux'
import Modal from '../UI/Modal/Modal'
import FavoritesList from '../FavoritesList/FavoritesList'

interface IHeader {
    filter: IFilter;
    setFilter: (arg: IFilter) => void;
}

const Header: FC<IHeader> = ({filter, setFilter}) => {
    const { favorites } = useAppSelector(state => state.FavoriteReducer);
    const [isFavoritesVisible, setFavoritesVisible] = useState<boolean>(false)

    return (
        <header className={styles.header}>
            <div className={styles.wrapper}>
                <div>
                    <a href="#" className={styles.link}>
                        <span>WildWhisk</span>
                        <img src={Logo} alt="Logo WildWhisk" />
                    </a>
                </div>
                <div className={styles.input}>
                    <Input
                        value={filter.query}
                        onChange={e => setFilter({...filter, query: e.target.value})} 
                        type="text" 
                        placeholder='Search...' 
                    />
                    <img src={SearchIcon} alt="Search icon" />
                </div>
                <button className={styles.btn} onClick={() => setFavoritesVisible(true)}>
                    <span className={styles.counter}>{favorites.length}</span>
                    <img src={FavoriteIcon} alt="Favorite icon" />
                </button>
                <Button>
                    <span className={styles.counter}>0</span>
                    <img src={CardIcon} alt="Card icon" />
                    <span>Card</span>
                </Button>
            </div>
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
