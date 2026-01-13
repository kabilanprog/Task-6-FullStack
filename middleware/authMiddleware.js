const jwt=require("jsonwebtoken");
module.exports=function(req,res,next){
 const token=req.header("Authorization");
 if(!token)return res.status(401).json({msg:"No token"});
 try{const d=jwt.verify(token,process.env.JWT_SECRET);req.user=d;next();}
 catch(e){res.status(401).json({msg:"Invalid token"});}
};