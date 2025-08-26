import { Route, Routes } from 'react-router-dom'
import Cart from '../../pages/Cart'
import Products from '../../pages/Products'
import Error from '../../pages/Error'
import ProductId from '../../pages/ProductId'

const AppRouter = () => {
    return (
        <div>
            <Routes>
                <Route path="/cart" element={<Cart />} />
                <Route path="/" element={<Products />} />
                <Route path="products/:id" element={<ProductId />} />
                <Route path="*" element={<Error />}/>
            </Routes>
        </div>
    )
}

export default AppRouter
