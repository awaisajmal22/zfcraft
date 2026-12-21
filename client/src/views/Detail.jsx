import React,{useState,useEffect} from 'react';
import {useParams,Link} from 'react-router-dom';
import {Plus,Minus,ShoppingBag} from 'lucide-react';
import {useStore} from '../context/StoreContext';
import {request} from '../services/api';
import {money} from '../utils/format';
import {getImageUrl} from '../utils/imageUrl';
export default function Detail(){const{id}=useParams();const[p,setP]=useState(null);const[qty,setQty]=useState(1);const{add}=useStore();useEffect(()=>{request('/products/'+id).then(setP).catch(()=>{})},[id]);if(!p)return <main className="section">Loading product...</main>;return <main className="section detail"><div className="detailimage"><img src={getImageUrl(p.images?.[0])} alt={p.name}/></div><div><span className="eyebrow">{p.category}</span><h1>{p.name}</h1><h2>{money(p.price)}</h2><p>{p.description}</p><p>{p.stock>0?`In stock: ${p.stock}`:'Out of stock'}</p><div className="quantity"><button onClick={()=>setQty(Math.max(1,qty-1))}><Minus size={18}/></button>{qty}<button onClick={()=>setQty(Math.min(p.stock,qty+1))}><Plus size={18}/></button></div><button className="btn" disabled={!p.stock} onClick={()=>{for(let i=0;i<qty;i++)add(p)}}>Add to bag <ShoppingBag size={18}/></button>{p.customizable&&<p><Link to="/custom">Request a personalized version →</Link></p>}</div></main>}
