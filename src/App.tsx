import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import AppLayout from './components/layout/AppLayout';
import CatalogPage from './pages/CatalogPage';
import BookDetailPage from './pages/BookDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import PaymentPage from './pages/PaymentPage';
import SuccessPage from './pages/SuccessPage';
import WishlistPage from './pages/WishlistPage';
import OrdersPage from './pages/OrdersPage';
import WritersPage from './pages/WritersPage';
import LoginPage from './pages/LoginPage';
export default function App(){return <BrowserRouter><StoreProvider><Routes><Route element={<AppLayout/>}><Route index element={<CatalogPage/>}/><Route path="book/:id" element={<BookDetailPage/>}/><Route path="cart" element={<CartPage/>}/><Route path="checkout" element={<CheckoutPage/>}/><Route path="payment" element={<PaymentPage/>}/><Route path="success" element={<SuccessPage/>}/><Route path="wishlist" element={<WishlistPage/>}/><Route path="orders" element={<OrdersPage/>}/><Route path="writers" element={<WritersPage/>}/><Route path="login" element={<LoginPage/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Route></Routes></StoreProvider></BrowserRouter>}
