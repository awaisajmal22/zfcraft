import {useState} from 'react';
import {request} from '../services/api';
const emptyForm={name:'',email:'',phone:'',description:'',imageUrl:''};
export function useCustomRequestViewModel(){
 const [form,setForm]=useState(emptyForm);const[message,setMessage]=useState('');
 async function submit(e){e.preventDefault();try{await request('/custom-requests',{method:'POST',body:JSON.stringify(form)});setMessage('Your request has been submitted. We will contact you soon.');setForm(emptyForm)}catch(e){setMessage(e.message)}}
 return {form,setForm,message,submit};
}
