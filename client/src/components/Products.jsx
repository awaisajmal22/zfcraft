import React,{useState,useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {request} from '../services/api';
import ProductCard from './ProductCard';
export default function Products({featured=false}){const[items,setItems]=useState([]);const[loading,setLoading]=useState(true);const[error,setError]=useState('');const location=useLocation();const q=new URLSearchParams(location.search);useEffect(()=>{setLoading(true);request('/products'+(featured?'':'?'+q.toString())).then(d=>setItems(featured?d.products.filter(p=>p.featured).slice(0,4):d.products)).catch(e=>setError(e.message)).finally(()=>setLoading(false))},[location.search,featured]);return <div className="productsgrid">{loading?<p>Loading products...</p>:error?<p>{error}</p>:items.length?items.map(p=><ProductCard key={p._id} p={p}/>):<p>No products found.</p>}</div>}
