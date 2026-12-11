import React,{useEffect} from 'react';
import {Routes,Route,useLocation} from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Product from './pages/Product';
import Favorites from './pages/Favorites';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import {Empty} from './components/State';
import {useShop} from './context/ShopContext';
export default function App(){const loc=useLocation(),shop=useShop();useEffect(()=>{window.scrollTo(0,0)},[loc.pathname]);return <><Header/><main style={{'--hero-image':'url(/assets/hero.jpg)','--products-image':'url(/assets/products.jpg)','--products-image-2':'url(/assets/products-2.jpg)','--category-image':'url(/assets/categories.jpg)'}}><Routes><Route path="/" element={<Home/>}/><Route path="/catalog" element={<Catalog/>}/><Route path="/product/:id" element={<Product/>}/><Route path="/favorites" element={<Favorites/>}/><Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/study" element={<Catalog key="study" study/>}/><Route path="*" element={<div className="shell simple-page"><Empty title="Такой страницы нет" description="Вернись к выбору экипировки."/></div>}/></Routes></main><Footer/>{shop.toast&&<div className="toast" role="status">{shop.toast}</div>}</>}
