import styles from './Footer.module.scss'
import facebookIcon from '../../assets/icons/facebook.svg'
import instagramIcon from '../../assets/icons/instagram.svg'
import tiktokIcon from '../../assets/icons/tiktok.svg'
import youtubeIcon from '../../assets/icons/youtube.svg'
import type { FC } from 'react'

const Footer: FC = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.wrapper}>
                <div className={styles.body}>
                    <ul className={styles.list}>
                        <h2 className={styles.title}>Contacts</h2>
                        <li className={styles.item}>Address: 123 Pet Lovers St., New York, NY 10001</li>
                        <li className={styles.item} >
                            Phone: <a href="tel:+15551234567">+1 (555) 123-4567</a>
                        </li>
                        <li className={styles.item} >
                            Email: <a href="#">info@wildwhisk.com</a>
                        </li>
                        <li className={styles.item} >
                            Website: <a href="#">www.wildwhisk.com</a>
                        </li>
                    </ul>
                    <ul className={styles.list}>
                        <h2 className={styles.title}>Opening Hours:</h2>
                        <li className={styles.item}>Mon-Fri: 9:00 AM – 8:00 PM</li>
                        <li className={styles.item}>Sat-Sun: 10:00 AM – 6:00 PM</li>
                    </ul>
                    <ul className={styles.list}>
                        <h2 className={styles.title}>Social Media</h2>
                        <li className={styles.item}>
                            <img src={facebookIcon} alt="facebook icon" />
                            <a href="https://facebook.com">Facebook</a>
                        </li>
                        <li className={styles.item}>
                            <img src={instagramIcon} alt="instagram icon" />
                            <a href="https://instagram.com">Instagram</a>
                        </li>
                        <li className={styles.item}>
                            <img src={tiktokIcon} alt="tiktok icon" />
                            <a href="https://tiktok.com">TikTok</a>
                        </li>
                        <li className={styles.item}>
                            <img src={youtubeIcon} alt="youtube icon" />
                            <a href="https://youtube.com">YouTube</a>
                        </li>
                    </ul>
                </div>
                <div className={styles.desc}>© 2025 WildWhisk. All rights reserved.</div>
            </div>
        </footer>
    )
}

export default Footer;
