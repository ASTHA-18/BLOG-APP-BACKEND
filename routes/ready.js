const ready=require("../controllers/ready.js");
// kya main kaam kar sakta hoon
const express=require("express");
const router=express.Router();//parenthesis lgana mt bhulna

router.get('/',ready);
module.exports=router;

