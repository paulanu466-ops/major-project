import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.min.js"
import { BrowserRouter, Routes, Route} from "react-router";
import CartProvider from "./context/CartProvider.jsx";
import App from "../src/App.jsx"
import Sign_in from "../src/pages/signin.jsx"
import Sign_up from "./pages/signup.jsx";
import ShopPage from "./pages/ShopPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import ForgotPasswordPage from "./pages/ForgotPasswordPage.jsx";
import ConfirmRecoveryCodePage from "./pages/ConfirmRecoveryCodePage.jsx";
import EnterNewPasswordPage from "./pages/EnterNewPasswordPage.jsx";

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <CartProvider>
                <Routes>
                    <Route path="/" element={<App />} />
                    <Route path="/shop" element={<ShopPage />} />
                    <Route path="/signin" element={<Sign_in/>} />
                    <Route path="/signUp" element={<Sign_up/>} />
                    <Route path="/product/:id" element={<ProductPage/>} />
                    <Route path="/cart" element={<CartPage/>} />
                    <Route path="/checkout" element={<CheckoutPage/>} />
                    <Route path="/forgot-password" element={<ForgotPasswordPage/>} />
                    <Route path="/confirm-email" element={<ConfirmRecoveryCodePage/>} />
                    <Route path="/enter-new-password" element={<EnterNewPasswordPage/>} />
                </Routes>
            </CartProvider>
        </BrowserRouter>

    </StrictMode>,
)
