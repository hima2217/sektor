export async function getProducts(signal) {
  const response=await fetch('/api/products',{signal});
  if(!response.ok)throw new Error('Не удалось загрузить каталог.');
  const data=await response.json();
  if(!Array.isArray(data)||!data.every(p=>p&&typeof p.id==='string'&&typeof p.name==='string'&&Number.isFinite(p.price)&&typeof p.category==='string'&&Array.isArray(p.sizes)&&p.sizes.every(s=>typeof s==='string')))throw new Error('Некорректные данные каталога.');
  return data;
}
