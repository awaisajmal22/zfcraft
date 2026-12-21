import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import {Product, User} from './models/index.js';
dotenv.config({path:new URL('../.env', import.meta.url)});
if (!process.env.MONGODB_URI) throw new Error('Set MONGODB_URI in server/.env');
await mongoose.connect(process.env.MONGODB_URI);
// Prices are example placeholders in PKR. Replace with your real prices, stock and photos in Admin.
const samples = [
  ['Beaded Jewelry','beaded-jewelry',950],
  ['Resin Jewelry','resin-jewelry',1250],
  ['Resin Coaster','resin-coaster',1450],
  ['Resin Keychain','resin-keychain',450],
  ['Mobile Charms','mobile-charms',550],
  ['Customize Mug','customize-mug',1350],
  ['Customize LED Lamps','customize-led-lamps',3500],
  ['Customized Diaries','customized-diaries',1600],
  ['Customized Pens','customized-pens',650],
  ['Customize Wallet Set','customize-wallet-set',3200],
];
for (const [name, category, price] of samples) {
  const slug = category;
  await Product.updateOne({slug}, {$setOnInsert:{name,slug,category,price,stock:0,description:`${name} — handcrafted by Z&F Crafts. Contact us on WhatsApp for customization and availability.`,images:[],featured:true,customizable:true,active:true}}, {upsert:true});
}
if(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD){
  const email=process.env.ADMIN_EMAIL.toLowerCase();
  const existing=await User.findOne({email});
  if(!existing) await User.create({name:'Store Admin',email,passwordHash:await bcrypt.hash(process.env.ADMIN_PASSWORD,12),role:'admin'});
  else console.log('Admin email already exists; existing role and password unchanged.');
}
console.log('Z&F Crafts categories seeded. Add real images, prices and stock in /admin.');
await mongoose.disconnect();
