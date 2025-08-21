import { type FC, type ComponentProps } from 'react'
import styles from './Button.module.scss'

type ButtonType = ComponentProps<"button">

const Button: FC<ButtonType> = ({children, ...props}) => {
    return (
        <button {...props} className={styles.button}>
            {children}
        </button>
    )
}

export default Button;
