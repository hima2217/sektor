import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const files=['hero.jpg',...Array.from({length:24},(_,i)=>'product-'+String(i).padStart(2,'0')+'.jpg'),...Array.from({length:4},(_,i)=>'category-0'+i+'.jpg')];
const asset=p=>'data:image/jpeg;base64,'+readFileSync(new URL('../public/assets/'+p,import.meta.url)).toString('base64');
const baseCss=read('src/styles/tokens.css')+read('src/styles/main.css').replace("@import './tokens.css';",'');
const js=read('src/utils/catalog.js').replaceAll('export ','')+'\nconst PRODUCTS='+read('src/data/products.json')+';\n'+read('preview/app.js');
function build(resolve){
 const photos=Array.from({length:24},(_,i)=>{const n=String(i).padStart(2,'0');return '--product-'+n+':url('+resolve('product-'+n+'.jpg')+')'}).concat(Array.from({length:4},(_,i)=>'--category-'+i+':url('+resolve('category-0'+i+'.jpg')+')')).join(';');
 const css=baseCss+':root{--hero-image:url('+resolve('hero.jpg')+');'+photos+'}';
 return '<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#142b30"><title>SEKTOR — территория движения</title><style>'+css+'</style></head><body><div id="app"></div><div id="toast-root"></div><script>'+js+'</script></body></html>';
}
writeFileSync(new URL('../preview/index.html',import.meta.url),build(asset));
if(process.argv.includes('--editable')){
 const base=new URL('../preview/editable/',import.meta.url);
 mkdirSync(new URL('images/',base),{recursive:true});
 for(const file of files)copyFileSync(new URL('../public/assets/'+file,import.meta.url),new URL('images/'+file,base));
 writeFileSync(new URL('index.html',base),build(p=>'images/'+p));
}
