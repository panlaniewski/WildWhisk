import { BrowserRouter } from "react-router-dom"
import Header from "./components/Header/Header"
import Footer from "./components/Footer/Footer"
import AppRouter from "./components/AppRouter/AppRouter"


const App = () => {
    return (
        <BrowserRouter>
            <Header />
            <div className="page">
                <div className="page__container">
                    <AppRouter />
                </div>
            </div>
            <Footer />
        </BrowserRouter>
    )
}

export default App
