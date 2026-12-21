import React from 'react';
import { money } from '../../utils/format';
export default function OrderManager({orders,onStatusChange}) {return <div className="admintable">{orders.map(o=><div className="orderrow" key={o._id}><span>#{o._id.slice(-8)}<small>{o.customer?.name} · {o.customer?.phone}</small></span><span>{money(o.total)}<small>{o.paymentMethod} · {o.paymentStatus}</small></span><select value={o.status} onChange={e=>onStatusChange(o._id,e.target.value)}>{['pending','processing','shipped','delivered','cancelled'].map(s=><option key={s} value={s}>{s}</option>)}</select></div>)}</div>}
