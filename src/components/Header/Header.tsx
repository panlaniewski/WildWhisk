import { type FC } from 'react'
import Input from '../UI/Input/Input'
import Button from '../UI/Button/Button'
import styles from "./Header.module.scss"
import Logo from "../../assets/img/Logo.svg"
import SearchIcon from "../../assets/icons/search.svg"
import FavoriteIcon from "../../assets/icons/favorite.svg"
import CardIcon from "../../assets/icons/card.svg"

const Header: FC = () => {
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
                    <Input type="text" placeholder='Search...' />
                    <button className={styles.btn}>
                        <img src={SearchIcon} alt="Search icon" />
                    </button>
                </div>
                <button className={styles.btn}>
                    <span className={styles.counter}>0</span>
                    <img src={FavoriteIcon} alt="Favorite icon" />
                </button>
                <Button>
                    <span className={styles.counter}>0</span>
                    <img src={CardIcon} alt="Card icon" />
                    <span>Card</span>
                </Button>
            </div>
        </header>
    )
}

export default Header;
