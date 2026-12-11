import {useState,useEffect} from 'react';
export function usePersistentState(key,initial,normalize=v=>v){
  const [value,setValue]=useState(()=>{try{return normalize(JSON.parse(localStorage.getItem(key))??initial)}catch{return initial}});
  useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(value));}catch{}},[key,value]);
  return [value,setValue];
}
