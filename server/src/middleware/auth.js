import jwt from 'jsonwebtoken';
import {User} from '../models/index.js';
export async function optionalAuth(req,res,next){try{const token=req.headers.authorization?.replace(/^Bearer /,'');if(token){const payload=jwt.verify(token,process.env.JWT_SECRET);req.user=await User.findById(payload.id).select('-passwordHash');}}catch{}next()}
export function requireAuth(req,res,next){if(!req.user)return res.status(401).json({error:'Login required'});next()}
export function requireAdmin(req,res,next){if(req.user?.role!=='admin')return res.status(403).json({error:'Admin only'});next()}
