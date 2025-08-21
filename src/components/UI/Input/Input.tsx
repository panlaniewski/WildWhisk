import { type FC, type ComponentProps } from 'react'
import styles from './Input.module.scss'

type InputType = ComponentProps<"input">

const Input: FC<InputType> = (props) => {
    return (
        <input {...props} className={styles.input} />
    )
}

export default Input;
