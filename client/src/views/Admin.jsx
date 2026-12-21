import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { useAdminViewModel } from '../viewmodels/useAdminViewModel';
import ProductManager from '../components/admin/ProductManager';
import OrderManager from '../components/admin/OrderManager';
import CustomRequestManager from '../components/admin/CustomRequestManager';
import ProductEditor from '../components/admin/ProductEditor';
export default function Admin(){
 const {user}=useStore();const vm=useAdminViewModel(user?.role==='admin');
 if(user?.role!=='admin')return <main className="section"><h1>Admin access required</h1><Link to="/login">Sign in as administrator</Link></main>;
 return <main className="section page admin"><span className="eyebrow">STORE MANAGEMENT</span><h1>Admin dashboard</h1>
 <div className="stats"><div><small>Products</small><strong>{vm.products.length}</strong></div><div><small>Orders</small><strong>{vm.orders.length}</strong></div><div><small>Pending orders</small><strong>{vm.orders.filter(o=>o.status==='pending').length}</strong></div><div><small>Custom requests</small><strong>{vm.requests.length}</strong></div></div>
 <div className="filters">{['products','orders','requests'].map(t=><button className={vm.tab===t?'active':''} onClick={()=>vm.setTab(t)} key={t}>{t}</button>)}</div>
 {vm.error&&<p className="error" role="alert">{vm.error}</p>}
 {vm.tab==='products'&&<ProductManager products={vm.products} onAdd={vm.startAdd} onEdit={vm.setEdit}/>}
 {vm.tab==='orders'&&<OrderManager orders={vm.orders} onStatusChange={vm.changeOrder}/>}
 {vm.tab==='requests'&&<CustomRequestManager requests={vm.requests}/>}
 {vm.edit&&<ProductEditor edit={vm.edit} setEdit={vm.setEdit} onSave={vm.save} onClose={()=>vm.setEdit(null)}/>}
 </main>;
}
