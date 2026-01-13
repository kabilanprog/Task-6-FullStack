const mongoose=require("mongoose");
const schema=new mongoose.Schema({name:String,email:String,message:String,userId:String});
module.exports=mongoose.model("Form",schema);