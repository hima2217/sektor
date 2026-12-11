import React,{useState,useMemo,useEffect} from 'react';
import {useSearchParams} from 'react-router-dom';
import {useShop} from '../context/ShopContext';
import {categories,filterProducts} from '../utils/catalog';
import FilterPanel from '../components/FilterPanel';
import ProductCard from '../components/ProductCard';
import {ProductStatus} from '../components/State';
import Icon from '../components/Icon';
const initial={category:'Все',query:'',feature:'',maxPrice:'',size:'',sort:'default'};
export default function Catalog({study=false}){
  const [params]=useSearchParams(),shop=useShop(),[filters,setFilters]=useState(()=>({...initial,category:params.get('category')||'Все',query:params.get('q')||''})),[variant,setVariant]=useState('B'),[open,setOpen]=useState(false);
  useEffect(()=>{setFilters({...initial,category:categories.includes(params.get('category'))?params.get('category'):'Все',query:params.get('q')||''})},[params]);
  const results=useMemo(()=>filterProducts(shop.data,filters),[shop.data,filters]);
  const sizes=useMemo(()=>[...new Set(shop.data.filter(p=>filters.category==='Все'||p.category===filters.category).flatMap(p=>p.sizes))],[shop.data,filters.category]);
  const change=(key,value)=>setFilters(previous=>({...previous,[key]:value,...(key==='category'?{feature:'',size:''}:{})}));
  const reset=()=>setFilters({...initial});
  const activeFilters=Object.entries(filters).filter(([k,v])=>k!=='category'&&k!=='sort'&&v).map(([k,v])=>[k,k==='maxPrice'?'До '+Number(v).toLocaleString('ru-RU')+' ₽':k==='size'?'Размер '+v:v]);
  return <div className="shell screen"><div className="catalog-top"><div className="micro eyebrow">Экипировка / {study?'Исследование':'Коллекция 2026'}</div><h1 className="display-title">{study?'Исследование':'Каталог.'}</h1><div className="catalog-subtitle"><p>{study?'Сравнение двух вариантов панели фильтрации.':'Спортивная экипировка под твою задачу. Найди нужное среди 24 моделей.'}</p><span className="micro muted">SEKTOR / SUPPLY</span></div></div>
  {study&&<div className="study-bar"><strong>Вариант фильтров</strong>{['A','B'].map(v=><button key={v} className={'chip '+(v===variant?'active':'')} onClick={()=>{setVariant(v);reset()}}>{v==='A'?'A — общий':'B — контекстный'}</button>)}</div>}
  <div className="category-strip">{categories.map(c=><button className={'chip '+(filters.category===c?'active':'')} key={c} aria-pressed={filters.category===c} onClick={()=>change('category',c)}>{c}</button>)}</div>
  <div className="catalog-layout"><FilterPanel filters={filters} variant={variant} sizes={sizes} open={open} onChange={change} onReset={reset}/>
    <div><div className="toolbar"><span className="muted" aria-live="polite">{shop.loading?'Загрузка…':results.length+' товаров'}</span><button className="button secondary mobile-filter" onClick={()=>setOpen(!open)} aria-expanded={open}><Icon name="filter"/>Фильтры</button><select className="field sort" aria-label="Сортировка" value={filters.sort} onChange={e=>change('sort',e.target.value)}><option value="default">По популярности</option><option value="low">Сначала дешевле</option><option value="high">Сначала дороже</option><option value="new">Сначала новинки</option></select></div>
    {activeFilters.length>0&&<div className="catalog-results-meta" aria-label="Активные фильтры">{activeFilters.map(([k,v])=><button className="chip" key={k} onClick={()=>change(k,'')}>{v}<span aria-hidden="true">×</span></button>)}</div>}
    <ProductStatus {...shop}>{results.length?<div className="product-grid">{results.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="empty"><h3>Нет подходящих товаров</h3><p>Попробуй другие параметры фильтрации.</p><button className="button dark" onClick={reset}>Сбросить фильтры</button></div>}</ProductStatus></div>
  </div></div>
}
