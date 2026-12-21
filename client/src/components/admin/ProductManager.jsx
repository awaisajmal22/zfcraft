import React from 'react';
import { Plus } from 'lucide-react';
import { money } from '../../utils/format';
export default function ProductManager({products,onAdd,onEdit}) {return <><button className="btn" onClick={onAdd}>Add product <Plus size={18}/></button><div className="admintable">{products.map(p=><div className="orderrow" key={p._id}><span>{p.name}</span><span>{money(p.price)}</span><span>Stock: {p.stock}</span><button onClick={()=>onEdit({...p})}>Edit</button></div>)}</div></>}
