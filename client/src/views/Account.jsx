import React,{useState,useEffect} from 'react';
import {Link} from 'react-router-dom';
import {useStore} from '../context/StoreContext';
import {request} from '../services/api';
import {money} from '../utils/format';
export default function Account(){const{user}=useStore();const[orders,setOrders]=useState([]);useEffect(()=>{if(user)request('/orders/mine').then(setOrders).catch(()=>{})},[user]);if(!user)return <main className="section"><Link to="/login">Please sign in</Link></main>;return <main className="section page"><h1>Hello, {user.name}</h1><h2>My orders</h2>{orders.length?orders.map(o=><div className="orderrow" key={o._id}><span>#{o._id.slice(-8)}</span><span>{new Date(o.createdAt).toLocaleDateString()}</span><span>{money(o.total)}</span><strong>{o.status} · {o.paymentStatus}</strong></div>):<p>No orders yet.</p>}</main>}
