import { type FC, type ReactNode } from 'react'
import styles from './Modal.module.scss'

interface IModal {
    children: ReactNode;
    isVisible: boolean;
    setVisible: (arg: boolean) => void;
}

const Modal: FC<IModal> = ({children, isVisible, setVisible}) => {
    return (
        <div 
            className={`${styles.modal} ${isVisible ? styles.active : ''}`} 
            onClick={() => setVisible(false)}
        >
            <div 
                className={`${styles.content} ${isVisible ? styles.active : ''}`} 
                onClick={e => e.stopPropagation()}
            >
                {children}
            </div>
        </div>
    )
}

export default Modal;