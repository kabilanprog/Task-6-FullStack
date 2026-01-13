const express=require("express");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
const User=require("../models/User");
const router=express.Router();
router.post("/register",async(req,res)=>{
 const {name,email,password}=req.body;
 const h=await bcrypt.hash(password,10);
 await new User({name,email,password:h}).save();
 res.json({msg:"Registered"});
});
router.post("/login",async(req,res)=>{
 const {email,password}=req.body;
 const u=await User.findOne({email});
 if(!u)return res.status(400).json({msg:"No user"});
 const ok=await bcrypt.compare(password,u.password);
 if(!ok)return res.status(400).json({msg:"Wrong"});
 const t=jwt.sign({id:u._id},process.env.JWT_SECRET,{expiresIn:"1h"});
 res.json({token:t});
});
module.exports=router;