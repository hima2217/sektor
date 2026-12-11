import React from 'react';
import {Link} from 'react-router-dom';
import {rub} from '../utils/catalog';
import {useShop} from '../context/ShopContext';
import Icon from './Icon';
export function ProductArt({product}){return <div className="product-art" role="img" aria-label={product.description+' '+product.name} style={{'--product-image':'url(/assets/product-'+String(product.image).padStart(2,'0')+'.jpg)'}}/>}
export default function ProductCard({product:p}){
  const {favorites,toggleFavorite}=useShop(),saved=favorites.includes(p.id);
  return <article className="product-card">
    <Link to={'/product/'+p.id} className="product-media"><ProductArt product={p}/>{p.tag&&<span className="tag">{p.tag}</span>}</Link>
    <button className={'icon-btn fav '+(saved?'selected':'')} aria-label={saved?'Удалить из избранного':'В избранное'} aria-pressed={saved} onClick={()=>toggleFavorite(p.id)}><Icon name="heart"/></button>
    <Link className="product-info" to={'/product/'+p.id}><h3 className="product-name">{p.name}</h3><span className="price">{rub(p.price)}</span><p className="product-description">{p.description}</p></Link>
    <div className="product-meta"><span className="color-dot"/><span className="color-dot orange"/>{p.feature}<span className="product-category">{p.category}</span></div>
  </article>
}
