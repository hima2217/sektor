export const categories = ['Все','Бег','Вода','Зал','Игровые'];
export const featureGroups = { 'Бег':['Асфальт','Трейл','Аксессуары'], 'Вода':['Зеркальные линзы','Водное поло','Тренировки','Аксессуары'], 'Зал':['Силовые','Функциональные','Восстановление','Аксессуары'], 'Игровые':['Футбол','Теннис','Баскетбол','Волейбол'] };
export const rub = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
export function filterProducts(products, filters = {}) {
  const query = (filters.query || '').trim().toLocaleLowerCase('ru');
  const result = products.filter(p =>
    (!filters.category || filters.category === 'Все' || p.category === filters.category) &&
    (!query || [p.name,p.description,p.category,p.feature].join(' ').toLocaleLowerCase('ru').includes(query)) &&
    (!filters.feature || p.feature === filters.feature) &&
    (!filters.maxPrice || p.price <= Number(filters.maxPrice)) &&
    (!filters.size || p.sizes.includes(filters.size)));
  return filters.sort === 'low' ? result.sort((a,b)=>a.price-b.price) : filters.sort === 'high' ? result.sort((a,b)=>b.price-a.price) : filters.sort === 'new' ? result.sort((a,b)=>Number(b.tag==='НОВИНКА')-Number(a.tag==='НОВИНКА')) : result;
}
export function addCart(cart, id, size) {
  const index=cart.findIndex(x=>x.id===id && x.size===size);
  return index<0 ? [...cart,{id,size,qty:1}] : cart.map((x,i)=>i===index?{...x,qty:Math.min(99,x.qty+1)}:x);
}
export function changeQty(cart,id,size,delta) {return cart.map(x=>x.id===id&&x.size===size?{...x,qty:Math.min(99,x.qty+delta)}:x).filter(x=>x.qty>0);}
export function cartTotal(cart,products) {return cart.reduce((sum,x)=>sum+(products.find(p=>p.id===x.id)?.price||0)*x.qty,0);}

export const filterSizes=(products,category,variant)=>[...new Set(products.filter(p=>variant==="A"||category==="Все"||p.category===category).flatMap(p=>p.sizes))].sort((a,b)=>a.localeCompare(b,"ru",{numeric:true}));

// Both implementations use exactly the same option ordering.
export function filterFeatures(category='Все',variant='B') {
  const all=[...new Set(Object.values(featureGroups).flat())];
  return variant==='A'||category==='Все'?all:(featureGroups[category]||all);
}
// Storage can be missing, damaged or contain outdated records.
export function normalizeFavorites(value,products) {
  return Array.isArray(value)?[...new Set(value.filter(id=>typeof id==='string'&&(!products||products.some(p=>p.id===id))))]:[];
}
export function normalizeCart(value,products) {
  if(!Array.isArray(value))return [];
  const out=[];
  for(const x of value){
    if(!x||typeof x.id!=='string'||typeof x.size!=='string'||!Number.isSafeInteger(x.qty)||x.qty<1||x.qty>99)continue;
    if(products&&!products.some(p=>p.id===x.id&&p.sizes.includes(x.size)))continue;
    const old=out.find(y=>y.id===x.id&&y.size===x.size);
    if(old)old.qty=Math.min(99,old.qty+x.qty);else out.push({id:x.id,size:x.size,qty:x.qty});
  }return out;
}
