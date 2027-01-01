//first we will import the mongoose fo rmodel schema funbctions
//then a variable bject wwhich will ocntain th schem aobject ,now in which layer doe sit exist-it exists in the odm layer
const mongoose=require("mongoose");
const blogschema=new mongoose.Schema({
title:{
    required:true,
    type:String,
    maxlength:500,
    minlength:3
},
content:{
    required:true,
    type:String,
    maxlength:3000,
    minlength:50
},
user:{
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User",
    required:false
}

},{timestamps:true});
module.exports=mongoose.model("blog",blogschema);//first arg must be a string(the collectionor model name the mongoose registers),the second arg must be a variable(schema object).
// passing "blogschema" in second arg in quotes passes plain text instead of our schema,so it breaks match

