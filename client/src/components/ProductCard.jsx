import React from 'react';
import {Link} from 'react-router-dom';
import {Plus} from 'lucide-react';
import {useStore} from '../context/StoreContext';
import {money} from '../utils/format';
import {getImageUrl} from '../utils/imageUrl';
export default function ProductCard({p}){const{add}=useStore();return <article className="product"><Link to={'/product/'+p.slug}><div className="productimage"><img src={getImageUrl(p.images?.[0])} alt={p.name} loading="lazy" onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src="https://placehold.co/600x700/f0e7df/6a4839?text=Z%26F+Crafts"}}/>{p.featured&&<span className="tag">HANDCRAFTED</span>}</div></Link><div className="productinfo"><span className="eyebrow">{p.category.replace('-',' ')}</span><Link to={'/product/'+p.slug}><h3>{p.name}</h3></Link><div className="productbottom"><strong>{money(p.price)}</strong><button disabled={!p.stock} onClick={()=>add(p)} title="Add to cart"><Plus size={19}/></button></div></div></article>}
