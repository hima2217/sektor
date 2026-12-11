import React,{useState,useEffect} from 'react';
import {Link,NavLink,useNavigate,useLocation} from 'react-router-dom';
import {useShop} from '../context/ShopContext';
import Icon from './Icon';
export const Logo=()=> <Link className="wordmark" to="/" aria-label="SEKTOR — главная">SEKTOR<em/></Link>;
export default function Header(){
  const {cart,favorites}=useShop();const [search,setSearch]=useState(false),[q,setQ]=useState(''),[mobile,setMobile]=useState(false);
  const nav=useNavigate(),location=useLocation();
  useEffect(()=>{setSearch(false);setMobile(false)},[location.pathname,location.search]);
  useEffect(()=>{if(!search&&!mobile)return;const onKey=e=>{if(e.key==='Escape'){setSearch(false);setMobile(false)}};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[search,mobile]);
  function submit(e){e.preventDefault();nav('/catalog?q='+encodeURIComponent(q));setSearch(false)}
  return <><header className="header"><div className="shell"><Logo/><nav className="nav" aria-label="Основная навигация"><NavLink to="/catalog">Каталог</NavLink><Link to="/catalog?category=Бег">Бег</Link><Link to="/catalog?category=Вода">Вода</Link><Link to="/catalog?category=Зал">Зал</Link><Link to="/catalog?category=Игровые">Игровые</Link></nav><div className="header-actions">
    <button className="icon-btn" aria-label="Поиск" onClick={()=>setSearch(true)}><Icon name="search"/></button>
    <Link to="/favorites" className="icon-btn" aria-label="Избранное"><Icon name="heart"/>{favorites.length>0&&<span className="count">{favorites.length}</span>}</Link>
    <Link to="/cart" className="icon-btn" aria-label="Корзина"><Icon name="bag"/>{cart.length>0&&<span className="count">{cart.reduce((n,x)=>n+x.qty,0)}</span>}</Link>
    <button className="icon-btn menu-mobile" aria-label="Меню" onClick={()=>setMobile(true)}><Icon name="menu"/></button>
  </div></div></header>
  {(search||mobile)&&<div className="overlay" onClick={()=>{setSearch(false);setMobile(false)}}><div role="dialog" aria-modal="true" className="search-box" onClick={e=>e.stopPropagation()}><div className="section-head"><h3>{search?'Найти экипировку':'Разделы магазина'}</h3><button className="icon-btn" aria-label="Закрыть" onClick={()=>{setSearch(false);setMobile(false)}}><Icon name="close"/></button></div>{search?<form onSubmit={submit}><input autoFocus aria-label="Поиск товаров" value={q} onChange={e=>setQ(e.target.value)} className="field" placeholder="Кроссовки, очки, мяч…"/><button className="button" type="submit">Найти</button></form>:<div className="sizes">{['Все','Бег','Вода','Зал','Игровые'].map(c=><Link key={c} className="chip" to={'/catalog?category='+c}>{c}</Link>)}</div>}</div></div>}</>
}
