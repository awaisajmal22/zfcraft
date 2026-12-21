import React from 'react';
export default function ProductEditor({edit,setEdit,onSave,onClose}) {
 return <div className="modalback"><form className="modal checkoutform" onSubmit={onSave}><h2>{edit._id?'Edit product':'New product'}</h2>
 { [['name','Name'],['slug','Slug'],['description','Description'],['category','Category'],['price','Price'],['stock','Stock']].map(([key,label])=><label key={key}>{label}<input required type={['price','stock'].includes(key)?'number':'text'} value={edit[key]??''} onChange={e=>setEdit({...edit,[key]:['price','stock'].includes(key)?Number(e.target.value):e.target.value})}/></label>)}
 <label>Image URLs (one per line)<textarea value={(edit.images||[]).join('\n')} onChange={e=>setEdit({...edit,images:e.target.value.split('\n').map(x=>x.trim()).filter(Boolean)})}/></label>
 {['featured','customizable','active'].map(k=><label key={k}><input type="checkbox" checked={!!edit[k]} onChange={e=>setEdit({...edit,[k]:e.target.checked})}/>{k}</label>)}
 <div className="modalactions"><button type="button" onClick={onClose}>Cancel</button><button className="btn" type="submit">Save product</button></div></form></div>;
}
