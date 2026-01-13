const express=require("express");
const Form=require("../models/Form");
const auth=require("../middleware/authMiddleware");
const router=express.Router();
router.post("/submit",auth,async(req,res)=>{
 await new Form({...req.body,userId:req.user.id}).save();
 res.json({msg:"Saved"});
});
router.get("/myforms",auth,async(req,res)=>{
 const d=await Form.find({userId:req.user.id});
 res.json(d);
});
module.exports=router;