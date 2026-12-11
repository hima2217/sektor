import React from 'react';
import {Link} from 'react-router-dom';
export function Empty({title='Ничего не найдено',description='Измените параметры поиска.',action='В каталог',to='/catalog'}){return <div className="empty"><h3>{title}</h3><p>{description}</p><Link to={to} className="button dark">{action}</Link></div>}
export function ProductStatus({loading,error,retry,children}){if(loading)return <div className="product-grid" aria-busy="true">{Array.from({length:6},(_,i)=><div className="skeleton" key={i}/>)}</div>;if(error)return <div className="empty"><h3>Не удалось загрузить товары</h3><p>{error}</p><button className="button dark" onClick={retry}>Повторить</button></div>;return children}
