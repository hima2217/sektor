import React from 'react';
import {useShop} from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import {ProductStatus,Empty} from '../components/State';
export default function Favorites(){const shop=useShop(),saved=shop.data.filter(p=>shop.favorites.includes(p.id));return <div className="shell simple-page screen"><div className="section-head"><h1 className="display-title">Избранное.</h1><span className="micro">{saved.length} товаров</span></div><ProductStatus {...shop}>{saved.length?<div className="product-grid">{saved.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<Empty title="Пока ничего не сохранено" description="Отмечай экипировку сердцем, чтобы вернуться к ней позже."/>}</ProductStatus></div>}
