import React,{createContext,useContext,useState,useRef,useEffect} from 'react';
import {usePersistentState} from '../hooks/usePersistentState';
import {useProducts} from '../hooks/useProducts';
import {addCart,changeQty,cartTotal,normalizeFavorites,normalizeCart} from '../utils/catalog';
const Context=createContext(null);
export function ShopProvider({children}){
  const products=useProducts();
  const [favorites,setFavorites]=usePersistentState('sektor-favorites',[],normalizeFavorites);
  const [cart,setCart]=usePersistentState('sektor-cart',[],normalizeCart);
  useEffect(()=>{if(!products.loading&&!products.error){setFavorites(v=>normalizeFavorites(v,products.data));setCart(v=>normalizeCart(v,products.data));}},[products.data,products.loading,products.error]);
  const [toast,setToast]=useState('');
  const timer=useRef(null);
  const notify=message=>{clearTimeout(timer.current);setToast(message);timer.current=setTimeout(()=>setToast(''),2500)};
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  const toggleFavorite=id=>{const exists=favorites.includes(id);setFavorites(prev=>exists?prev.filter(x=>x!==id):[...prev,id]);notify(exists?'Товар удалён из избранного':'Товар сохранён в избранном')};
  const add=(id,size)=>{if(!products.data.some(p=>p.id===id&&p.sizes.includes(size)))return;setCart(old=>addCart(old,id,size));notify('Товар добавлен в корзину')};
  const change=(id,size,delta)=>setCart(old=>changeQty(old,id,size,delta));
  return <Context.Provider value={{...products,favorites,cart,total:cartTotal(cart,products.data),toggleFavorite,add,change,clearCart:()=>setCart([]),toast,notify}}>{children}</Context.Provider>
}
export const useShop=()=>useContext(Context);
