import { useState, type FC } from 'react'
import styles from "./Select.module.scss"
import type { Labels } from '../../../models/IProduct';

interface Option {
    value: string | Labels;
    name: string;
}

interface ISelect {
    options: Option[];
    value?: string;
    onChange: (arg: string) => void;
}

const Select: FC<ISelect> = ({options, value, onChange}) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [selectedOption, setSelectedOption] = useState<Option | undefined>(
        options.find(option => option.value === value)
    );
    
    const handleSelect = (option: Option) => {
        setSelectedOption(option);
        setIsOpen(false);
        onChange(option.value); 
    };
    
    return (
        <div className={styles.select}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={styles.title}
            >
                Sort by: <span>{selectedOption ? selectedOption.name : ''}</span>
            </button>
            <div 
                className={`${styles.content} ${isOpen ? styles.active : ''}`}
                onMouseEnter={() => setIsOpen(true)}
                onMouseLeave={() => setIsOpen(false)}
            >
                <ul className={styles.list}>
                    {options.map(option => (
                        <li
                            key={option.value}
                            className={styles.option} 
                            onClick={() => handleSelect(option)}
                        >
                            {option.name}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default Select
