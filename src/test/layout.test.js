import {readFileSync,existsSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
const root=new URL('../../',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
const css=read('src/styles/main.css');
// Small static evaluator for the specific page-container selectors and breakpoint
// declarations we own; this is a regression check, not a browser box model.
function rules(text,width){
 const result=[];text=text.replace(/\/\*[\s\S]*?\*\//g,'');
 for(let i=0;i<text.length;){
  const open=text.indexOf('{',i);if(open<0)break;
  let depth=1,end=open+1;while(depth&&end<text.length){if(text[end]==='{')depth++;if(text[end]==='}')depth--;end++}
  const selector=text.slice(i,open).trim().replace(/^@import[^;]+;\s*/,'');
  const body=text.slice(open+1,end-1);
  if(selector.startsWith('@media')){const max=selector.match(/max-width:\s*(\d+)px/);if(max&&width<=+max[1])result.push(...rules(body,width))}
  else if(!selector.startsWith('@'))result.push([selector,body]);
  i=end
 }
 return result
}
function computedGutter(path,width){
 const classes=path==='product'?['shell','detail','screen']:path==='catalog'?['shell','screen']:['shell','simple-page','screen'];
 let inline='',gutter='';
 // All participating rules are simple class selectors with equal specificity.
 for(const [sel,body] of rules(css,width)){
  if(!sel.split(',').some(s=>/^\.[\w-]+(?:\.[\w-]+)*$/.test(s.trim())&&s.trim().slice(1).split('.').every(c=>classes.includes(c))))continue;
  for(const d of body.split(';')){const at=d.indexOf(':');if(at<0)continue;const key=d.slice(0,at).trim(),v=d.slice(at+1).trim();
   if(key==='--gutter')gutter=v;
   if(key==='padding'){const p=v.split(/\s+/);inline=p.length===1?p[0]:p[1]}
   if(key==='padding-inline')inline=v
  }
 }
 return inline==='var(--gutter)'?parseInt(gutter):parseInt(inline);
}
test('page gutters stay equal for checkout, cart, product, favorites and catalog at all tested breakpoints',()=>{
 for(const width of [320,360,390,680,681,768,850,851,1000,1001,1280,1440,1920]){
  const expected=width<=680?16:width<=1000?25:44;
  for(const path of ['checkout','cart','product','favorites','catalog'])assert.equal(computedGutter(path,width),expected,path+' @ '+width);
 }
});
test('CTA and stats use a wrapping group with explicit gap; checkout uses internal padding',()=>{
 assert.match(css,/\.hero-actions\{display:flex;align-items:center;flex-wrap:wrap;gap:18px 25px/);
 assert.match(css,/\.hero \.hero-actions \.button\{margin:0/);
 assert.match(css,/\.checkout-form\{padding:clamp\(18px,3vw,32px\);gap:20px/);
 assert.match(css,/@media\(max-width:850px\)\{\.cart-layout\{grid-template-columns:minmax\(0,1fr\)/);
});
test('editable preview, if generated, reuses the same JS and all 29 existing image files',()=>{
 if(!existsSync(new URL('preview/editable/index.html',root)))return;
 const regular=read('preview/index.html'),editable=read('preview/editable/index.html');
 assert.equal(regular.match(/<script>([\s\S]+)<\/script>/)[1],editable.match(/<script>([\s\S]+)<\/script>/)[1]);
 const images=[...editable.matchAll(/url\(images\/([^)]*\.jpg)\)/g)].map(m=>m[1]);assert.equal(new Set(images).size,29);
 for(const img of images)assert.deepEqual(readFileSync(new URL('preview/editable/images/'+img,root)),readFileSync(new URL('public/assets/'+img,root)));
});
