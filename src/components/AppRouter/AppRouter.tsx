import { Route, Routes } from 'react-router-dom'
import { routes } from '../../router/routes'

const AppRouter = () => {
    return (
        <div>
            <Routes>
                {routes.map(route => 
                    <Route path={route.path} element={route.element} />
                )}
            </Routes>
        </div>
    )
}

export default AppRouter
