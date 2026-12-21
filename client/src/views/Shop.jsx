import {categories} from '../data/categories';
import React from 'react';
import {useLocation,Link} from 'react-router-dom';
import Products from '../components/Products';
export default function Shop(){const location=useLocation();const q=new URLSearchParams(location.search);return <main className="section page"><span className="eyebrow">THE COLLECTION</span><h1>Handmade treasures</h1><p>Explore beautiful pieces made with skill, care and tradition.</p><div className="filters">{[['All',''],...categories.map(x=>[x[0],x[1]])].map(([n,c])=><Link className={(q.get('category')||'')===c?'active':''} key={n} to={'/shop'+(c?'?category='+c:'')}>{n}</Link>)}</div><Products/></main>}
