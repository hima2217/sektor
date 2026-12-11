import test from 'node:test';
import assert from 'node:assert/strict';
import {handleRequest} from '../../server/index.mjs';
async function request(url,method='GET'){const r={status:0,body:null,headers:{},writeHead(s,h={}){this.status=s;this.headers=h},end(b){this.body=b?.toString()}};await handleRequest({url,method},r);return r}
test('GET catalogue returns valid JSON and 24 records',async()=>{const r=await request('/api/products');assert.equal(r.status,200);assert.equal(JSON.parse(r.body).length,24);assert.match(r.headers['Content-Type'],/json/)});
test('GET single product and 404 state',async()=>{const r=await request('/api/products/flow-race');assert.equal(r.status,200);assert.equal(JSON.parse(r.body).name,'FLOW RACE');assert.equal((await request('/api/products/unknown')).status,404)});
test('API invalid route and unsupported methods',async()=>{assert.equal((await request('/api/unknown')).status,404);assert.equal((await request('/api/products','POST')).status,405);assert.equal((await request('/api/products','HEAD')).body,undefined)});

test('asset and malformed URL errors do not fall back to HTML',async()=>{assert.equal((await request('/assets/not-found.jpg')).status,404);assert.equal((await request('/%E0%A4%A')).status,400);assert.equal((await request('/api')).status,404);assert.equal((await request('/api/products/flow-race','HEAD')).body,undefined)});
test('API product endpoint returns each catalogue record',async()=>{const all=JSON.parse((await request('/api/products')).body);for(const p of all){const r=await request('/api/products/'+p.id);assert.equal(r.status,200);assert.deepEqual(JSON.parse(r.body),p)}}); 
