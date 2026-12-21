import WhatsAppButton from './components/WhatsAppButton';
import React from 'react';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import {Provider} from './context/StoreContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './views/Home';
import Shop from './views/Shop';
import Detail from './views/Detail';
import Cart from './views/Cart';
import Checkout from './views/Checkout';
import Auth from './views/Auth';
import Account from './views/Account';
import Custom from './views/Custom';
import Admin from './views/Admin';
import ContactView from './views/ContactView';
export default function App(){return <Provider><BrowserRouter><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/product/:id" element={<Detail/>}/><Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/login" element={<Auth/>}/><Route path="/account" element={<Account/>}/><Route path="/custom" element={<Custom/>}/><Route path="/admin" element={<Admin/>}/><Route path="/contact" element={<ContactView/>}/></Routes><Footer/><WhatsAppButton/></BrowserRouter></Provider>}
