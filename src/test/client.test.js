import test from 'node:test';
import assert from 'node:assert/strict';
import {getProducts} from '../api/products.js';
test('HTTP client passes AbortSignal and handles good response',async()=>{const before=globalThis.fetch;const c=new AbortController();try{globalThis.fetch=async(url,options)=>{assert.equal(url,'/api/products');assert.equal(options.signal,c.signal);return{ok:true,json:async()=>[{id:'id',name:'name',price:1,category:'Бег',sizes:['42']}]}};assert.equal((await getProducts(c.signal)).length,1)}finally{globalThis.fetch=before}});
test('HTTP client rejects server error and malformed JSON payload',async()=>{const before=globalThis.fetch;try{globalThis.fetch=async()=>({ok:false});await assert.rejects(getProducts(),/Не удалось/);globalThis.fetch=async()=>({ok:true,json:async()=>({bad:1})});await assert.rejects(getProducts(),/Некорректные данные/)}finally{globalThis.fetch=before}});
