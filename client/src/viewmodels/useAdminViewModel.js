import { useCallback, useEffect, useState } from 'react';
import { request } from '../services/api';
const blankProduct = { name:'', slug:'', description:'', category:'beaded-jewelry', price:0, stock:0, images:[], featured:false, customizable:false, active:true };
export function useAdminViewModel(isAdmin) {
  const [tab,setTab]=useState('products');
  const [products,setProducts]=useState([]);
  const [orders,setOrders]=useState([]);
  const [requests,setRequests]=useState([]);
  const [edit,setEdit]=useState(null);
  const [error,setError]=useState('');
  const refresh=useCallback(async()=>{
    try { const [p,o,c]=await Promise.all([request('/products/all'),request('/orders'),request('/custom-requests')]);setProducts(p);setOrders(o);setRequests(c);setError(''); }
    catch(e){setError(e.message)}
  },[]);
  useEffect(()=>{if(isAdmin) refresh()},[isAdmin,refresh]);
  const startAdd=()=>setEdit({...blankProduct});
  const save=async(e)=>{e.preventDefault();try{await request('/products'+(edit._id?'/'+edit._id:''),{method:edit._id?'PUT':'POST',body:JSON.stringify(edit)});setEdit(null);await refresh()}catch(e){setError(e.message)}};
  const changeOrder=async(id,status)=>{try{await request('/orders/'+id,{method:'PATCH',body:JSON.stringify({status})});await refresh()}catch(e){setError(e.message)}};
  return {tab,setTab,products,orders,requests,edit,setEdit,error,startAdd,save,changeOrder};
}
