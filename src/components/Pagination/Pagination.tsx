import type { FC } from "react"
import Button from "../UI/Button/Button";
import type { IProduct } from "../../models/IProduct";
import styles from "./Pagination.module.scss"

interface IPagination {
    products: IProduct[];
    page: number;
    setPage: (arg: number) => void;
}

const Pagination: FC<IPagination> = ({page, setPage, products}) => {
    return (
        <div className={styles.wrapper}>
            {products && products.length > 0 && page != 1 &&
                <Button onClick={() => page >= 1 ? setPage(page - 1) : null}>
                    Prev
                </Button>
            }
            {products && products.length === 8 &&
                <Button onClick={() => setPage(page + 1)}>
                    Next
                </Button>
            }
        </div>
    )
}

export default Pagination
