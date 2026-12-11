import React from 'react';
import {filterFeatures} from '../utils/catalog';
export default function FilterPanel({filters,onChange,onReset,variant,open,sizes=[]}){
  const features=filterFeatures(filters.category,variant);
  return <aside className={'sidebar '+(open?'open':'')}>
    <div className="sidebar-head"><h3>Фильтры</h3><button className="link-btn" onClick={onReset}>Сбросить</button></div>
    <div className="filter-group"><label htmlFor="find">Поиск</label><input id="find" className="field" value={filters.query} onChange={e=>onChange('query',e.target.value)} placeholder="Название товара"/></div>
    <div className="filter-group"><label htmlFor="maxprice">Цена до</label><select id="maxprice" className="field" value={filters.maxPrice} onChange={e=>onChange('maxPrice',e.target.value)}><option value="">Любая</option>{[3000,5000,8000,12000,15000].map(p=><option key={p} value={p}>{p.toLocaleString('ru-RU')} ₽</option>)}</select></div>
    <div className="filter-group"><label>{variant==='B'&&filters.category!=='Все'?'Характеристики · '+filters.category:'Характеристики'}</label><div className="filter-list"><label><input type="radio" name="feature" checked={!filters.feature} onChange={()=>onChange('feature','')}/>Все</label>{features.map(f=><label key={f}><input type="radio" name="feature" checked={filters.feature===f} onChange={()=>onChange('feature',f)}/>{f}</label>)}</div></div>
    <div className="filter-group"><label htmlFor="sizefilter">Размер</label><select id="sizefilter" className="field" value={filters.size} onChange={e=>onChange('size',e.target.value)}><option value="">Все размеры</option>{sizes.map(s=><option key={s}>{s}</option>)}</select></div>
  </aside>
}
