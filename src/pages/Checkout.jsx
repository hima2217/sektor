import React,{useState} from 'react';
import {Link} from 'react-router-dom';
import {useShop} from '../context/ShopContext';
import {rub} from '../utils/catalog';
import {Empty,ProductStatus} from '../components/State';
export default function Checkout(){const shop=useShop(),[fields,setFields]=useState({name:'',email:'',address:''}),[done,setDone]=useState(false);
  const change=e=>setFields(x=>({...x,[e.target.name]:e.target.value}));
  function submit(e){e.preventDefault();if(shop.loading||shop.error||!shop.cart.some(x=>shop.data.some(p=>p.id===x.id&&p.sizes.includes(x.size))))return;setDone(true);shop.clearCart()}
  return <div className="shell simple-page screen"><h1 className="display-title" style={{marginBottom:30}}>Оформление.</h1>{done?<div className="empty"><h3>Заказ оформлен</h3><p>Данные не отправлены. Оплата не производилась.</p><Link className="button dark" to="/catalog">В каталог</Link></div>:<ProductStatus {...shop}>{shop.cart.some(x=>shop.data.some(p=>p.id===x.id&&p.sizes.includes(x.size)))?<form className="checkout-form" onSubmit={submit}><label>Имя<input required name="name" autoComplete="name" className="field" value={fields.name} onChange={change}/></label><label>Электронная почта<input required name="email" type="email" autoComplete="email" className="field" value={fields.email} onChange={change}/></label><label>Адрес<input required name="address" autoComplete="street-address" className="field" value={fields.address} onChange={change}/></label><div className="checkout-total"><span>Итого</span><strong>{rub(shop.total)}</strong></div><button className="button" type="submit">Подтвердить заказ</button></form>:<Empty title="Корзина пуста"/>}</ProductStatus>}</div>
}
