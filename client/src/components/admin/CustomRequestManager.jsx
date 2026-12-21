import React from 'react';
import { getImageUrl } from '../../utils/imageUrl';
export default function CustomRequestManager({requests}) {return <div className="admintable">{requests.map(r=><div className="orderrow" key={r._id}><span>{r.name}<small>{r.email} · {r.phone}</small></span><span>{r.description}</span>{r.imageUrl&&<a href={getImageUrl(r.imageUrl)} target="_blank" rel="noreferrer">Reference image</a>}</div>)}</div>}
