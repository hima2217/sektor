import {useState,useEffect} from 'react';
import {getProducts} from '../api/products.js';
export function useProducts(){
  const [state,setState]=useState({data:[],loading:true,error:null});
  const [attempt,setAttempt]=useState(0);
  useEffect(()=>{
    const controller=new AbortController();
    setState(s=>({...s,loading:true,error:null}));
    getProducts(controller.signal).then(data=>setState({data,loading:false,error:null})).catch(error=>{if(error.name!=='AbortError')setState({data:[],loading:false,error:error.message});});
    return ()=>controller.abort();
  },[attempt]);
  return {...state,retry:()=>setAttempt(x=>x+1)};
}
