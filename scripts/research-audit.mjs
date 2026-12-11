import {readFileSync,writeFileSync} from 'node:fs';
import {featureGroups,filterProducts} from '../src/utils/catalog.js';
const data=JSON.parse(readFileSync(new URL('../src/data/products.json',import.meta.url)));
const features=[...new Set(Object.values(featureGroups).flat())];
const rows=Object.entries(featureGroups).map(([category,subset])=>({category,A:features.length,B:subset.length,irrelevantA:features.length-subset.length,irrelevantB:0,reduction:((features.length-subset.length)/features.length*100).toFixed(1)}));
const tasks=[
  {name:'Очки с зеркальными линзами до 5 000 ₽',filters:{category:'Вода',feature:'Зеркальные линзы',maxPrice:'5000'},steps:3},
  {name:'Обувь для асфальта, размер 42, до 12 000 ₽',filters:{category:'Бег',feature:'Асфальт',size:'42',maxPrice:'12000'},steps:4},
  {name:'Ролик для восстановления до 3 000 ₽',filters:{category:'Зал',feature:'Восстановление',maxPrice:'3000'},steps:3},
  {name:'Мяч для волейбола до 5 000 ₽',filters:{category:'Игровые',feature:'Волейбол',maxPrice:'5000'},steps:3}
].map(t=>({...t,result:filterProducts(data,t.filters).map(p=>p.name).join(', ')}));
const out={method:'Структурное экспертное сравнение; измерено число доступных параметров, пользовательские времена не собирались.',totalFeatures:features.length,rows,tasks};
writeFileSync(new URL('../docs/research-audit.json',import.meta.url),JSON.stringify(out,null,2));
console.log(JSON.stringify(out,null,2));
